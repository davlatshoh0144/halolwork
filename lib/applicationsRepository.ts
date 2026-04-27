import {
  addJobApplication as addLocalJobApplication,
  getAllJobApplications as getAllLocalJobApplications,
  getApplicationsByJobId as getLocalApplicationsByJobId,
  getJobApplicationsByUserId as getLocalJobApplicationsByUserId,
  getJobApplicationById as getLocalJobApplicationById,
  type JobApplicationRecord,
} from "@/lib/marketplaceMvp";
import { getCurrentUser } from "@/lib/authRepository";
import { USE_SUPABASE } from "@/lib/storageMode";
import { getSupabaseClient } from "@/lib/supabaseClient";

type JobApplicationInput = Omit<JobApplicationRecord, "id" | "createdAt">;

type JobApplicationRow = {
  id: string;
  user_id: string | null;
  created_at: string;
  job_id: string;
  worker_name: string;
  phone_or_telegram: string;
  message: string;
  proposed_price: string;
  estimated_time: string;
};

function mapRowToApplicationRecord(row: JobApplicationRow): JobApplicationRecord {
  return {
    id: row.id,
    userId: row.user_id ?? undefined,
    createdAt: row.created_at,
    jobId: row.job_id,
    workerName: row.worker_name,
    phoneOrTelegram: row.phone_or_telegram,
    message: row.message,
    proposedPrice: row.proposed_price,
    estimatedTime: row.estimated_time,
  };
}

export async function createJobApplication(data: JobApplicationInput) {
  const currentUser = await getCurrentUser();

  if (!USE_SUPABASE) {
    return addLocalJobApplication({
      ...data,
      userId: currentUser?.id,
      userEmail: currentUser?.email,
    });
  }

  const client = getSupabaseClient();

  const { data: insertedRow, error } = await client
    .from("job_applications")
    .insert({
      user_id: currentUser?.id ?? null,
      job_id: data.jobId,
      worker_name: data.workerName,
      phone_or_telegram: data.phoneOrTelegram,
      message: data.message,
      proposed_price: data.proposedPrice,
      estimated_time: data.estimatedTime,
    })
    .select(
      "id, user_id, created_at, job_id, worker_name, phone_or_telegram, message, proposed_price, estimated_time",
    )
    .single<JobApplicationRow>();

  if (error) {
    throw new Error(error.message || "Failed to create job application");
  }

  return mapRowToApplicationRecord(insertedRow);
}

export async function getApplicationsByJobId(jobId: string) {
  if (!USE_SUPABASE) {
    return getLocalApplicationsByJobId(jobId);
  }

  const client = getSupabaseClient();

  const { data: rows, error } = await client
    .from("job_applications")
    .select(
      "id, user_id, created_at, job_id, worker_name, phone_or_telegram, message, proposed_price, estimated_time",
    )
    .eq("job_id", jobId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message || "Failed to load job applications");
  }

  return (rows ?? []).map((row) => mapRowToApplicationRecord(row as JobApplicationRow));
}

export async function getJobApplicationById(applicationId: string) {
  if (!USE_SUPABASE) {
    return getLocalJobApplicationById(applicationId);
  }

  const client = getSupabaseClient();

  const { data: row, error } = await client
    .from("job_applications")
    .select(
      "id, user_id, created_at, job_id, worker_name, phone_or_telegram, message, proposed_price, estimated_time",
    )
    .eq("id", applicationId)
    .maybeSingle<JobApplicationRow>();

  if (error) {
    throw new Error(error.message || "Failed to load job application");
  }

  return row ? mapRowToApplicationRecord(row) : null;
}

export async function getJobApplicationsByUser(userId: string) {
  if (!USE_SUPABASE) {
    return getLocalJobApplicationsByUserId(userId);
  }

  const client = getSupabaseClient();

  const { data: rows, error } = await client
    .from("job_applications")
    .select(
      "id, user_id, created_at, job_id, worker_name, phone_or_telegram, message, proposed_price, estimated_time",
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message || "Failed to load job applications");
  }

  return (rows ?? []).map((row) => mapRowToApplicationRecord(row as JobApplicationRow));
}

export async function getAllJobApplications() {
  if (!USE_SUPABASE) {
    return getAllLocalJobApplications();
  }

  const client = getSupabaseClient();

  const { data: rows, error } = await client
    .from("job_applications")
    .select(
      "id, user_id, created_at, job_id, worker_name, phone_or_telegram, message, proposed_price, estimated_time",
    )
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message || "Failed to load job applications");
  }

  return (rows ?? []).map((row) => mapRowToApplicationRecord(row as JobApplicationRow));
}
