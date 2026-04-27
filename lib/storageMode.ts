import { hasSupabaseCredentials } from "@/lib/supabaseClient";

export const USE_SUPABASE =
  process.env.NEXT_PUBLIC_USE_SUPABASE === "true" && hasSupabaseCredentials;
