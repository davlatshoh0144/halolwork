import {
  addWorkPost as addLocalWorkPost,
  deleteWorkPostById as deleteLocalWorkPostById,
  getWorkPostById as getLocalWorkPostById,
  getWorkPosts as getLocalWorkPosts,
  getWorkPostsByUserId as getLocalWorkPostsByUserId,
  getWorkPostsByWorker as getLocalWorkPostsByWorker,
  type WorkPostRecord,
} from "@/lib/marketplaceMvp";
import { getCurrentUser } from "@/lib/authRepository";
import { USE_SUPABASE } from "@/lib/storageMode";
import { getSupabaseClient } from "@/lib/supabaseClient";

type WorkPostInput = Omit<WorkPostRecord, "id" | "createdAt">;

type WorkPostRow = {
  id: string;
  user_id: string | null;
  created_at: string;
  work_title: string;
  skill: string;
  city: string;
  description: string;
  price: string;
  image_url: string | null;
  worker_name: string;
  contact_info: string;
  worker_id: string | null;
};

function mapRowToWorkPostRecord(row: WorkPostRow): WorkPostRecord {
  return {
    id: row.id,
    userId: row.user_id ?? undefined,
    createdAt: row.created_at,
    workTitle: row.work_title,
    skill: row.skill,
    city: row.city,
    description: row.description,
    price: row.price,
    imageUrl: row.image_url ?? undefined,
    workerName: row.worker_name,
    contactInfo: row.contact_info,
    workerId: row.worker_id ?? undefined,
  };
}

export async function createWorkPost(data: WorkPostInput) {
  const currentUser = await getCurrentUser();

  if (!USE_SUPABASE) {
    return addLocalWorkPost({
      ...data,
      userId: currentUser?.id,
      userEmail: currentUser?.email,
    });
  }

  const client = getSupabaseClient();

  const { data: insertedRow, error } = await client
    .from("work_posts")
    .insert({
      user_id: currentUser?.id ?? null,
      work_title: data.workTitle,
      skill: data.skill,
      city: data.city,
      description: data.description,
      price: data.price,
      image_url: data.imageUrl ?? null,
      worker_name: data.workerName,
      contact_info: data.contactInfo,
      worker_id: data.workerId ?? null,
    })
    .select(
      "id, user_id, created_at, work_title, skill, city, description, price, image_url, worker_name, contact_info, worker_id",
    )
    .single<WorkPostRow>();

  if (error) {
    throw new Error(error.message || "Failed to create work post");
  }

  return mapRowToWorkPostRecord(insertedRow);
}

export async function getWorkPosts() {
  if (!USE_SUPABASE) {
    return getLocalWorkPosts();
  }

  const client = getSupabaseClient();

  const { data: rows, error } = await client
    .from("work_posts")
    .select(
      "id, user_id, created_at, work_title, skill, city, description, price, image_url, worker_name, contact_info, worker_id",
    )
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message || "Failed to load work posts");
  }

  return (rows ?? []).map((row) => mapRowToWorkPostRecord(row as WorkPostRow));
}

export async function getWorkPostById(id: string) {
  if (!USE_SUPABASE) {
    return getLocalWorkPostById(id);
  }

  const client = getSupabaseClient();

  const { data: row, error } = await client
    .from("work_posts")
    .select(
      "id, user_id, created_at, work_title, skill, city, description, price, image_url, worker_name, contact_info, worker_id",
    )
    .eq("id", id)
    .maybeSingle<WorkPostRow>();

  if (error) {
    throw new Error(error.message || "Failed to load work post");
  }

  return row ? mapRowToWorkPostRecord(row) : null;
}

export async function getWorkPostsByWorker(workerId: string, workerName: string) {
  if (!USE_SUPABASE) {
    return getLocalWorkPostsByWorker(workerId, workerName);
  }

  const client = getSupabaseClient();

  const { data: rows, error } = await client
    .from("work_posts")
    .select(
      "id, user_id, created_at, work_title, skill, city, description, price, image_url, worker_name, contact_info, worker_id",
    )
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message || "Failed to load worker work posts");
  }

  const normalizedName = workerName.trim().toLowerCase();
  return (rows ?? [])
    .map((row) => mapRowToWorkPostRecord(row as WorkPostRow))
    .filter((post) => {
      const workerIdMatches = post.workerId === workerId;
      const workerNameMatches = post.workerName.trim().toLowerCase() === normalizedName;
      return workerIdMatches || workerNameMatches;
    });
}

export async function getWorkPostsByUser(userId: string) {
  if (!USE_SUPABASE) {
    return getLocalWorkPostsByUserId(userId);
  }

  const client = getSupabaseClient();

  const { data: rows, error } = await client
    .from("work_posts")
    .select(
      "id, user_id, created_at, work_title, skill, city, description, price, image_url, worker_name, contact_info, worker_id",
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message || "Failed to load work posts");
  }

  return (rows ?? []).map((row) => mapRowToWorkPostRecord(row as WorkPostRow));
}

export async function deleteWorkPostById(id: string) {
  if (!USE_SUPABASE) {
    return deleteLocalWorkPostById(id);
  }

  const client = getSupabaseClient();
  const { error } = await client.from("work_posts").delete().eq("id", id);

  if (error) {
    throw new Error(error.message || "Failed to delete work post");
  }

  return true;
}
