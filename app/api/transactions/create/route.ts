import { NextResponse } from "next/server";

import { supabaseAdmin } from "@/lib/supabase/admin";

export const runtime = "nodejs";

type CreateTransactionBody = {
  workerId?: string;
  serviceName?: string;
  amountUzs?: number;
};

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CreateTransactionBody;
    const workerId = body.workerId?.trim();
    const serviceName = body.serviceName?.trim();
    const amountUzs = Number(body.amountUzs);

    if (!workerId || !UUID_RE.test(workerId)) {
      return NextResponse.json({ error: "workerId must be a valid UUID" }, { status: 400 });
    }

    if (!serviceName) {
      return NextResponse.json({ error: "serviceName is required" }, { status: 400 });
    }

    if (!Number.isFinite(amountUzs) || amountUzs <= 0) {
      return NextResponse.json({ error: "amountUzs must be a positive number" }, { status: 400 });
    }

    const { data, error } = await supabaseAdmin
      .from("transactions")
      .insert({
        worker_id: workerId,
        service_name: serviceName,
        amount_uzs: amountUzs,
        status: "pending",
      })
      .select("id, qr_token")
      .single();

    if (error || !data) {
      return NextResponse.json({ error: "Failed to create transaction" }, { status: 500 });
    }

    const botUsername = process.env.TELEGRAM_BOT_USERNAME;
    if (!botUsername) {
      return NextResponse.json({ error: "Missing TELEGRAM_BOT_USERNAME" }, { status: 500 });
    }

    const qrToken = data.qr_token as string;
    const transactionId = data.id as string;
    const miniAppDeepLink = `https://t.me/${botUsername}?startapp=${qrToken}`;
    const botFallbackLink = `https://t.me/${botUsername}?start=${qrToken}`;

    return NextResponse.json(
      {
        transactionId,
        qrToken,
        miniAppDeepLink,
        botFallbackLink,
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}

