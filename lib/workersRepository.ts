import { type WorkerProfile } from "@/lib/marketplaceMvp";
import { getCurrentUser } from "@/lib/authRepository";
import { USE_SUPABASE } from "@/lib/storageMode";
import { getSupabaseClient } from "@/lib/supabaseClient";

type WorkerProfileFormData = {
  fullName: string;
  skill: string;
  city: string;
  contact: string;
  pricePerHour: string;
  pricePerDay: string;
  bio: string;
};

type StoredWorkerProfile = WorkerProfileFormData & {
  id?: string;
  userId?: string;
  userEmail?: string;
  verifiedJobs?: number;
};

type WorkerRow = {
  id: string;
  user_id: string | null;
  full_name: string;
  skill: string;
  city: string;
  contact: string;
  price_per_hour: string;
  price_per_day: string;
  bio: string;
  trust_score: number | null;
  verified_jobs: number | null;
};

const WORKER_STORAGE_KEY = "halolwork_worker_profiles";

function mapStoredToWorkerProfile(
  worker: StoredWorkerProfile,
  fallbackId: string,
): WorkerProfile {
  return {
    id: worker.id ?? fallbackId,
    userId: worker.userId,
    userEmail: worker.userEmail,
    name: worker.fullName,
    skill: worker.skill,
    city: worker.city,
    trustScore: 70,
    verifiedJobs: worker.verifiedJobs ?? 0,
    hourlyPrice: worker.pricePerHour,
    dayPrice: worker.pricePerDay,
    bio: worker.bio,
  };
}

function mapRowToWorkerProfile(row: WorkerRow): WorkerProfile {
  return {
    id: row.id,
    userId: row.user_id ?? undefined,
    name: row.full_name,
    skill: row.skill,
    city: row.city,
    trustScore: row.trust_score ?? 70,
    verifiedJobs: row.verified_jobs ?? 0,
    hourlyPrice: row.price_per_hour,
    dayPrice: row.price_per_day,
    bio: row.bio,
  };
}

function readLocalWorkers(): StoredWorkerProfile[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(WORKER_STORAGE_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw) as StoredWorkerProfile[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalWorkers(workers: StoredWorkerProfile[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(WORKER_STORAGE_KEY, JSON.stringify(workers));
}

export async function createWorkerProfile(data: WorkerProfileFormData) {
  const currentUser = await getCurrentUser();

  if (USE_SUPABASE) {
    const client = getSupabaseClient();

    const { data: insertedRow, error } = await client
      .from("workers")
      .insert({
        user_id: currentUser?.id ?? null,
        full_name: data.fullName,
        skill: data.skill,
        city: data.city,
        contact: data.contact,
        price_per_hour: data.pricePerHour,
        price_per_day: data.pricePerDay,
        bio: data.bio,
      })
      .select(
        "id, user_id, full_name, skill, city, contact, price_per_hour, price_per_day, bio, trust_score, verified_jobs",
      )
      .single<WorkerRow>();

    if (error) {
      throw new Error(error.message || "Failed to create worker profile");
    }

    return mapRowToWorkerProfile(insertedRow);
  }

  const existing = readLocalWorkers();
  const nextProfile: StoredWorkerProfile = {
    ...data,
    userId: currentUser?.id,
    userEmail: currentUser?.email,
    verifiedJobs: 0,
    id:
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
  };
  saveLocalWorkers([nextProfile, ...existing]);

  return mapStoredToWorkerProfile(nextProfile, nextProfile.id ?? "local-worker-new");
}

export async function getWorkerProfiles() {
  if (USE_SUPABASE) {
    const client = getSupabaseClient();

    const { data: rows, error } = await client
      .from("workers")
      .select(
        "id, user_id, full_name, skill, city, contact, price_per_hour, price_per_day, bio, trust_score, verified_jobs",
      )
      .order("created_at", { ascending: false });

    if (error) {
      throw new Error(error.message || "Failed to load worker profiles");
    }

    return (rows ?? []).map((row) => mapRowToWorkerProfile(row as WorkerRow));
  }

  return readLocalWorkers().map((worker, index) =>
    mapStoredToWorkerProfile(worker, `local-worker-${index}`),
  );
}

export async function getWorkerById(id: string) {
  if (USE_SUPABASE) {
    const client = getSupabaseClient();

    const { data: row, error } = await client
      .from("workers")
      .select(
        "id, user_id, full_name, skill, city, contact, price_per_hour, price_per_day, bio, trust_score, verified_jobs",
      )
      .eq("id", id)
      .maybeSingle<WorkerRow>();

    if (error) {
      throw new Error(error.message || "Failed to load worker profile");
    }

    return row ? mapRowToWorkerProfile(row) : null;
  }

  const workers = readLocalWorkers();
  const worker = workers.find((item) => item.id === id);
  if (!worker) return null;
  return mapStoredToWorkerProfile(worker, id);
}

export async function getWorkerProfilesByUser(userId: string) {
  if (USE_SUPABASE) {
    const client = getSupabaseClient();

    const { data: rows, error } = await client
      .from("workers")
      .select(
        "id, user_id, full_name, skill, city, contact, price_per_hour, price_per_day, bio, trust_score, verified_jobs",
      )
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) {
      throw new Error(error.message || "Failed to load worker profiles");
    }

    return (rows ?? []).map((row) => mapRowToWorkerProfile(row as WorkerRow));
  }

  return readLocalWorkers()
    .filter((worker) => worker.userId === userId)
    .map((worker, index) => mapStoredToWorkerProfile(worker, `local-worker-${index}`));
}

export async function deleteWorkerProfileById(id: string) {
  if (USE_SUPABASE) {
    const client = getSupabaseClient();
    const { error } = await client.from("workers").delete().eq("id", id);
    if (error) {
      throw new Error(error.message || "Failed to delete worker profile");
    }
    return true;
  }

  const workers = readLocalWorkers();
  const next = workers.filter((worker) => worker.id !== id);
  const deleted = next.length !== workers.length;
  if (deleted) {
    saveLocalWorkers(next);
  }
  return deleted;
}
