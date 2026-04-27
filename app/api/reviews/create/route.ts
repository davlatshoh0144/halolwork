import { NextResponse } from "next/server";

import { supabaseAdmin } from "@/lib/supabase/admin";
import { resolveAndUpsertTelegramProfile } from "@/lib/telegram/profile";
import { updateWorkerScore } from "@/lib/trust/updateScore";

export const runtime = "nodejs";

type CreateReviewBody = {
  transactionId?: string;
  rating?: number;
  comment?: string;
  photoUrl?: string;
  initData?: string;
};

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

type TransactionRow = {
  id: string;
  client_id: string | null;
  status: "pending" | "confirmed" | "disputed" | "expired";
};

export async function POST(request: Request) {
  try {
    const { transactionId, rating, comment, photoUrl, initData } = (await request.json()) as CreateReviewBody;

    if (!transactionId || typeof transactionId !== "string" || !UUID_RE.test(transactionId)) {
      return NextResponse.json({ error: "transactionId must be a valid UUID" }, { status: 400 });
    }

    const ratingNum = Number(rating);
    if (!Number.isInteger(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      return NextResponse.json({ error: "rating must be an integer between 1 and 5" }, { status: 400 });
    }

    if (!initData || typeof initData !== "string") {
      return NextResponse.json({ error: "initData is required" }, { status: 400 });
    }

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    if (!botToken) {
      return NextResponse.json({ error: "Server Telegram auth is not configured" }, { status: 500 });
    }

    const profileResult = await resolveAndUpsertTelegramProfile(initData, botToken);
    if (!profileResult.profile) {
      return NextResponse.json({ error: profileResult.error }, { status: profileResult.status });
    }

    const currentUser = profileResult.profile;

    const { data: txData, error: txError } = await supabaseAdmin
      .from("transactions")
      .select("id, client_id, status")
      .eq("id", transactionId)
      .single();

    if (txError || !txData) {
      return NextResponse.json({ error: "Transaction not found" }, { status: 404 });
    }

    const transaction = txData as TransactionRow;
    if (transaction.status !== "confirmed") {
      return NextResponse.json({ error: "Only confirmed transactions can be reviewed" }, { status: 409 });
    }

    if (transaction.client_id !== currentUser.id) {
      return NextResponse.json({ error: "Only the confirmed client can submit a review" }, { status: 403 });
    }

    const { data: existingReview } = await supabaseAdmin
      .from("reviews")
      .select("id")
      .eq("transaction_id", transactionId)
      .maybeSingle();

    if (existingReview) {
      return NextResponse.json({ error: "Review already exists for this transaction" }, { status: 409 });
    }

    const { data: createdReview, error: createError } = await supabaseAdmin
      .from("reviews")
      .insert({
        transaction_id: transactionId,
        rating: ratingNum,
        comment: comment?.trim() || null,
        photo_url: photoUrl?.trim() || null,
      })
      .select("*")
      .single();

    if (createError || !createdReview) {
      return NextResponse.json({ error: "Failed to create review" }, { status: 500 });
    }

    try {
      await updateWorkerScore(transactionId);
    } catch {
      return NextResponse.json({ error: "Review created, but trust score update failed" }, { status: 500 });
    }

    return NextResponse.json({ review: createdReview }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}
