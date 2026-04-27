import { NextResponse } from "next/server";

import { supabaseAdmin } from "@/lib/supabase/admin";
import { resolveAndUpsertTelegramProfile } from "@/lib/telegram/profile";

export const runtime = "nodejs";

type ConfirmTransactionBody = {
  qrToken?: string;
  initData?: string;
};

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

type TransactionRow = {
  id: string;
  worker_id: string;
  status: "pending" | "confirmed" | "disputed" | "expired";
};

export async function POST(request: Request) {
  try {
    const { qrToken, initData } = (await request.json()) as ConfirmTransactionBody;
    if (!qrToken || typeof qrToken !== "string" || !UUID_RE.test(qrToken)) {
      return NextResponse.json({ error: "qrToken must be a valid UUID" }, { status: 400 });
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

    const clientProfile = profileResult.profile;

    const { data: txData, error: txError } = await supabaseAdmin
      .from("transactions")
      .select("id, worker_id, status")
      .eq("qr_token", qrToken)
      .single();

    if (txError || !txData) {
      return NextResponse.json({ error: "Transaction not found" }, { status: 404 });
    }

    const transaction = txData as TransactionRow;

    if (transaction.status !== "pending") {
      return NextResponse.json({ error: "Transaction already processed" }, { status: 409 });
    }

    if (transaction.worker_id === clientProfile.id) {
      return NextResponse.json({ error: "Worker cannot confirm their own transaction" }, { status: 403 });
    }

    const { data: updatedTx, error: updateError } = await supabaseAdmin
      .from("transactions")
      .update({
        client_id: clientProfile.id,
        status: "confirmed",
        confirmed_at: new Date().toISOString(),
      })
      .eq("id", transaction.id)
      .eq("status", "pending")
      .select("id, status, client_id, confirmed_at")
      .single();

    if (updateError || !updatedTx) {
      return NextResponse.json({ error: "Transaction could not be confirmed" }, { status: 409 });
    }

    return NextResponse.json(
      {
        success: true,
        transaction: updatedTx,
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}

