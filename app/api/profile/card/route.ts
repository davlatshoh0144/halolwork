import { NextResponse } from "next/server";

import { supabaseAdmin } from "@/lib/supabase/admin";

export const runtime = "nodejs";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

type ProfileRow = {
  full_name: string | null;
  username: string | null;
  trust_score: number | null;
};

type RatingRow = {
  rating: number;
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId")?.trim();

  if (!userId || !UUID_RE.test(userId)) {
    return NextResponse.json({ error: "userId must be a valid UUID" }, { status: 400 });
  }

  const { data: profileData, error: profileError } = await supabaseAdmin
    .from("profiles")
    .select("full_name, username, trust_score")
    .eq("id", userId)
    .single();

  if (profileError || !profileData) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }

  const { count: totalJobs, error: jobsError } = await supabaseAdmin
    .from("transactions")
    .select("id", { head: true, count: "exact" })
    .eq("worker_id", userId)
    .eq("status", "confirmed");

  if (jobsError) {
    return NextResponse.json({ error: "Failed to load jobs stats" }, { status: 500 });
  }

  const { data: ratingsData, error: ratingsError } = await supabaseAdmin
    .from("reviews")
    .select("rating, transactions!inner(worker_id)")
    .eq("transactions.worker_id", userId);

  if (ratingsError) {
    return NextResponse.json({ error: "Failed to load review stats" }, { status: 500 });
  }

  const ratings = (ratingsData as RatingRow[] | null) ?? [];
  const totalReviews = ratings.length;
  const avgRating =
    totalReviews > 0 ? Number((ratings.reduce((sum, row) => sum + Number(row.rating || 0), 0) / totalReviews).toFixed(2)) : 0;

  const profile = profileData as ProfileRow;
  const name = profile.full_name || profile.username || "Unnamed Worker";

  return NextResponse.json(
    {
      name,
      trustScore: profile.trust_score ?? 50,
      totalJobs: totalJobs ?? 0,
      totalReviews,
      avgRating,
    },
    { status: 200 },
  );
}

