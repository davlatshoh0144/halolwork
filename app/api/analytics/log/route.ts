import { NextResponse } from "next/server";

export const runtime = "nodejs";

type AnalyticsPayload = {
  event?: string;
  meta?: Record<string, unknown>;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as AnalyticsPayload;
    if (!body.event || typeof body.event !== "string") {
      return NextResponse.json({ error: "event is required" }, { status: 400 });
    }

    console.log("[analytics]", {
      event: body.event,
      meta: body.meta || {},
      ts: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Invalid analytics payload" }, { status: 400 });
  }
}

