import {
  getAllVerifications as getAllLocalVerifications,
  getVerificationsByUserId as getLocalVerificationsByUserId,
  getVerificationByToken as getLocalVerificationByToken,
  normalizeVerificationStatus,
  saveVerification as saveLocalVerification,
  updateVerificationStatus as updateLocalVerificationStatus,
  type VerificationRecord,
  type VerificationStatus,
} from "@/lib/verificationMvp";
import { getCurrentUser } from "@/lib/authRepository";
import { incrementWorkerVerifiedJobsByName } from "@/lib/marketplaceMvp";
import { USE_SUPABASE } from "@/lib/storageMode";
import { getSupabaseClient } from "@/lib/supabaseClient";

type VerificationRow = {
  token: string;
  user_id: string | null;
  created_at: string;
  offer_title: string | null;
  agency_name: string | null;
  country: string | null;
  contact_info: string | null;
  amount_requested: string | null;
  notes: string | null;
  status: string;
  job_id: string | null;
  application_id: string | null;
  worker_name: string | null;
  client_name: string | null;
  work_title: string | null;
};

function mapRowToVerificationRecord(row: VerificationRow): VerificationRecord {
  const normalizedStatus = normalizeVerificationStatus(
    row.status as VerificationStatus,
  );

  return {
    token: row.token,
    userId: row.user_id ?? undefined,
    offerTitle: row.offer_title ?? "",
    agencyName: row.agency_name ?? "",
    country: row.country ?? "",
    contactInfo: row.contact_info ?? "",
    amountRequested: row.amount_requested ?? "",
    notes: row.notes ?? "",
    status: normalizedStatus,
    createdAt: row.created_at,
    jobId: row.job_id ?? undefined,
    applicationId: row.application_id ?? undefined,
    workerName: row.worker_name ?? undefined,
    clientName: row.client_name ?? undefined,
    workTitle: row.work_title ?? undefined,
  };
}

async function incrementWorkerVerifiedJobs(workerName: string) {
  const normalizedName = workerName.trim();
  if (!normalizedName) return;

  if (USE_SUPABASE) {
    const client = getSupabaseClient();

    try {
      const { data: rows, error } = await client
        .from("workers")
        .select("id, verified_jobs")
        .ilike("full_name", normalizedName);

      if (!error && rows && rows.length > 0) {
        for (const row of rows) {
          const nextCount = ((row.verified_jobs as number | null) ?? 0) + 1;
          const { error: updateError } = await client
            .from("workers")
            .update({ verified_jobs: nextCount })
            .eq("id", row.id as string);
          if (updateError) continue;
        }
      }
    } catch {
      return;
    }
    return;
  } else {
    incrementWorkerVerifiedJobsByName(normalizedName);
  }
}

export async function createVerification(data: VerificationRecord) {
  const currentUser = await getCurrentUser();
  const recordWithUser: VerificationRecord = {
    ...data,
    userId: data.userId ?? currentUser?.id,
    userEmail: data.userEmail ?? currentUser?.email,
  };

  if (!USE_SUPABASE) {
    saveLocalVerification(recordWithUser);
    return recordWithUser;
  }

  const client = getSupabaseClient();
  const normalizedStatus = normalizeVerificationStatus(recordWithUser.status);
  const { data: insertedRow, error } = await client
    .from("verifications")
    .insert({
      user_id: recordWithUser.userId ?? null,
      token: recordWithUser.token,
      offer_title: recordWithUser.offerTitle || null,
      agency_name: recordWithUser.agencyName || null,
      country: recordWithUser.country || null,
      contact_info: recordWithUser.contactInfo || null,
      amount_requested: recordWithUser.amountRequested || null,
      notes: recordWithUser.notes || null,
      status: normalizedStatus,
      job_id: recordWithUser.jobId || null,
      application_id: recordWithUser.applicationId || null,
      worker_name: recordWithUser.workerName || null,
      client_name: recordWithUser.clientName || null,
      work_title: recordWithUser.workTitle || null,
    })
    .select(
      "token, user_id, created_at, offer_title, agency_name, country, contact_info, amount_requested, notes, status, job_id, application_id, worker_name, client_name, work_title",
    )
    .single<VerificationRow>();

  if (error) {
    throw new Error(error.message || "Failed to create verification");
  }

  return mapRowToVerificationRecord(insertedRow);
}

export async function getVerificationByToken(token: string) {
  if (!token.trim()) return null;

  if (!USE_SUPABASE) {
    return getLocalVerificationByToken(token);
  }

  const client = getSupabaseClient();

  const { data: row, error } = await client
    .from("verifications")
    .select(
      "token, user_id, created_at, offer_title, agency_name, country, contact_info, amount_requested, notes, status, job_id, application_id, worker_name, client_name, work_title",
    )
    .eq("token", token)
    .maybeSingle<VerificationRow>();

  if (error) {
    throw new Error(error.message || "Failed to load verification");
  }

  return row ? mapRowToVerificationRecord(row) : null;
}

export async function updateVerificationStatus(
  token: string,
  status: VerificationStatus,
) {
  if (!token.trim()) return null;

  if (!USE_SUPABASE) {
    return updateLocalVerificationStatus(token, status);
  }

  const currentRecord = await getVerificationByToken(token);
  if (!currentRecord) return null;

  const currentStatus = normalizeVerificationStatus(currentRecord.status);
  const nextStatus = normalizeVerificationStatus(status);

  if (currentStatus === nextStatus) {
    return currentRecord;
  }

  if (nextStatus === "completed") {
    const client = getSupabaseClient();

    const { data: completedRow, error: completedError } = await client
      .from("verifications")
      .update({ status: "completed" })
      .eq("token", token)
      .neq("status", "completed")
      .select(
        "token, user_id, created_at, offer_title, agency_name, country, contact_info, amount_requested, notes, status, job_id, application_id, worker_name, client_name, work_title",
      )
      .maybeSingle<VerificationRow>();

    if (completedError) {
      throw new Error(completedError.message || "Failed to update verification status");
    }

    if (!completedRow) {
      return getVerificationByToken(token);
    }

    const workerName = currentRecord.workerName ?? currentRecord.agencyName ?? "";
    if (workerName.trim()) {
      await incrementWorkerVerifiedJobs(workerName);
    }

    return mapRowToVerificationRecord(completedRow);
  }

  const client = getSupabaseClient();

  const { data: row, error } = await client
    .from("verifications")
    .update({ status: nextStatus })
    .eq("token", token)
    .select(
      "token, user_id, created_at, offer_title, agency_name, country, contact_info, amount_requested, notes, status, job_id, application_id, worker_name, client_name, work_title",
    )
    .maybeSingle<VerificationRow>();

  if (error) {
    throw new Error(error.message || "Failed to update verification status");
  }

  return row ? mapRowToVerificationRecord(row) : null;
}

export async function getVerificationsByUser(userId: string) {
  if (!USE_SUPABASE) {
    return getLocalVerificationsByUserId(userId);
  }

  const client = getSupabaseClient();
  const { data: rows, error } = await client
    .from("verifications")
    .select(
      "token, user_id, created_at, offer_title, agency_name, country, contact_info, amount_requested, notes, status, job_id, application_id, worker_name, client_name, work_title",
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message || "Failed to load verifications");
  }

  return (rows ?? []).map((row) => mapRowToVerificationRecord(row as VerificationRow));
}

export async function getAllVerifications() {
  if (!USE_SUPABASE) {
    return getAllLocalVerifications();
  }

  const client = getSupabaseClient();
  const { data: rows, error } = await client
    .from("verifications")
    .select(
      "token, user_id, created_at, offer_title, agency_name, country, contact_info, amount_requested, notes, status, job_id, application_id, worker_name, client_name, work_title",
    )
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message || "Failed to load verifications");
  }

  return (rows ?? []).map((row) => mapRowToVerificationRecord(row as VerificationRow));
}
