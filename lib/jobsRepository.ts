import {
  addJobRequest as addLocalJobRequest,
  deleteJobRequestById as deleteLocalJobRequestById,
  getJobRequestById as getLocalJobRequestById,
  getJobRequests as getLocalJobRequests,
  getJobRequestsByUserId as getLocalJobRequestsByUserId,
  type JobPostRecord,
} from "@/lib/marketplaceMvp";
import { getCurrentUser } from "@/lib/authRepository";
import { USE_SUPABASE } from "@/lib/storageMode";
import { getSupabaseClient } from "@/lib/supabaseClient";

type JobRequestInput = Omit<JobPostRecord, "id" | "createdAt">;

type JobRequestRow = {
  id: string;
  user_id: string | null;
  created_at: string;
  job_title: string;
  category: string;
  city: string;
  budget: string;
  description: string;
  contact_info: string;
};

function mapRowToJobRecord(row: JobRequestRow): JobPostRecord {
  return {
    id: row.id,
    userId: row.user_id ?? undefined,
    jobTitle: row.job_title,
    category: row.category,
    city: row.city,
    budget: row.budget,
    description: row.description,
    contactInfo: row.contact_info,
    createdAt: row.created_at,
  };
}

export async function createJobRequest(data: JobRequestInput) {
  const currentUser = await getCurrentUser();

  if (!USE_SUPABASE) {
    return addLocalJobRequest({
      ...data,
      userId: currentUser?.id,
      userEmail: currentUser?.email,
    });
  }

  const client = getSupabaseClient();

  const { data: insertedRow, error } = await client
    .from("job_requests")
    .insert({
      user_id: currentUser?.id ?? null,
      job_title: data.jobTitle,
      category: data.category,
      city: data.city,
      budget: data.budget,
      description: data.description,
      contact_info: data.contactInfo,
    })
    .select(
      "id, user_id, created_at, job_title, category, city, budget, description, contact_info",
    )
    .single<JobRequestRow>();

  if (error) {
    throw new Error(error.message || "Failed to create job request");
  }

  return mapRowToJobRecord(insertedRow);
}

export async function getJobRequests() {
  if (!USE_SUPABASE) {
    return getLocalJobRequests();
  }

  const client = getSupabaseClient();

  const { data: rows, error } = await client
    .from("job_requests")
    .select(
      "id, user_id, created_at, job_title, category, city, budget, description, contact_info",
    )
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message || "Failed to load job requests");
  }

  return (rows ?? []).map((row) => mapRowToJobRecord(row as JobRequestRow));
}

export async function getJobRequestById(id: string) {
  if (!USE_SUPABASE) {
    return getLocalJobRequestById(id);
  }

  const client = getSupabaseClient();

  const { data: row, error } = await client
    .from("job_requests")
    .select(
      "id, user_id, created_at, job_title, category, city, budget, description, contact_info",
    )
    .eq("id", id)
    .maybeSingle<JobRequestRow>();

  if (error) {
    throw new Error(error.message || "Failed to load job request");
  }

  return row ? mapRowToJobRecord(row) : null;
}

export async function getJobRequestsByUser(userId: string) {
  if (!USE_SUPABASE) {
    return getLocalJobRequestsByUserId(userId);
  }

  const client = getSupabaseClient();

  const { data: rows, error } = await client
    .from("job_requests")
    .select(
      "id, user_id, created_at, job_title, category, city, budget, description, contact_info",
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message || "Failed to load job requests");
  }

  return (rows ?? []).map((row) => mapRowToJobRecord(row as JobRequestRow));
}

export async function deleteJobRequestById(id: string) {
  if (!USE_SUPABASE) {
    return deleteLocalJobRequestById(id);
  }

  const client = getSupabaseClient();
  const { error } = await client.from("job_requests").delete().eq("id", id);

  if (error) {
    throw new Error(error.message || "Failed to delete job request");
  }

  return true;
}
