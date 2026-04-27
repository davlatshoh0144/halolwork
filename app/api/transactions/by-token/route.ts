import { NextResponse } from "next/server";

import { supabaseAdmin } from "@/lib/supabase/admin";

export const runtime = "nodejs";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

type WorkerJoin = {
  full_name: string | null;
  username: string | null;
};

type TransactionPreviewRow = {
  id: string;
  worker_id: string;
  service_name: string;
  amount_uzs: number | string;
  status: "pending" | "confirmed" | "disputed" | "expired";
  worker: WorkerJoin[] | null;
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const token = searchParams.get("token")?.trim();

  if (!token || !UUID_RE.test(token)) {
    return NextResponse.json({ error: "token must be a valid UUID" }, { status: 400 });
  }

  const { data, error } = await supabaseAdmin
    .from("transactions")
    .select("id, worker_id, service_name, amount_uzs, status, worker:profiles!transactions_worker_id_fkey(full_name, username)")
    .eq("qr_token", token)
    .single();

  if (error || !data) {
    return NextResponse.json({ error: "Transaction not found" }, { status: 404 });
  }

  const row = data as TransactionPreviewRow;
  const worker = row.worker?.[0];
  const workerName = worker?.full_name || worker?.username || "Unknown worker";

  return NextResponse.json(
    {
      id: row.id,
      worker_id: row.worker_id,
      service_name: row.service_name,
      amount_uzs: Number(row.amount_uzs),
      status: row.status,
      worker_name: workerName,
    },
    { status: 200 },
  );
}
