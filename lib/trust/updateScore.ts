import { supabaseAdmin } from "@/lib/supabase/admin";
import { calculateNewScore } from "@/lib/trust/score";

type TransactionRow = {
  worker_id: string;
};

type ReviewRow = {
  rating: number;
};

type ProfileRow = {
  trust_score: number | null;
};

export async function updateWorkerScore(transactionId: string) {
  const { data: txData, error: txError } = await supabaseAdmin
    .from("transactions")
    .select("worker_id")
    .eq("id", transactionId)
    .single();

  if (txError || !txData) {
    throw new Error("Failed to load transaction for score update");
  }

  const workerId = (txData as TransactionRow).worker_id;

  const { data: reviewData, error: reviewError } = await supabaseAdmin
    .from("reviews")
    .select("rating")
    .eq("transaction_id", transactionId)
    .single();

  if (reviewError || !reviewData) {
    throw new Error("Failed to load review for score update");
  }

  const rating = (reviewData as ReviewRow).rating;

  const { data: profileData, error: profileError } = await supabaseAdmin
    .from("profiles")
    .select("trust_score")
    .eq("id", workerId)
    .single();

  if (profileError || !profileData) {
    throw new Error("Failed to load worker profile for score update");
  }

  const oldScore = (profileData as ProfileRow).trust_score ?? 50;
  const newScore = calculateNewScore(oldScore, rating);

  const { error: updateError } = await supabaseAdmin
    .from("profiles")
    .update({ trust_score: newScore })
    .eq("id", workerId);

  if (updateError) {
    throw new Error("Failed to persist updated worker trust score");
  }
}

