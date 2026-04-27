import { NextResponse } from "next/server";

import { resolveAndUpsertTelegramProfile } from "@/lib/telegram/profile";

export const runtime = "nodejs";

type AuthRequestBody = {
  initData?: string;
};

export async function POST(request: Request) {
  try {
    const { initData } = (await request.json()) as AuthRequestBody;
    if (!initData || typeof initData !== "string") {
      return NextResponse.json({ error: "initData is required" }, { status: 400 });
    }

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    if (!botToken) {
      return NextResponse.json({ error: "Server Telegram auth is not configured" }, { status: 500 });
    }

    const result = await resolveAndUpsertTelegramProfile(initData, botToken);
    if (!result.profile) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    return NextResponse.json({ profile: result.profile }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}

