import { supabaseAdmin } from "@/lib/supabase/admin";
import {
  getTelegramUserFromInitData,
  type TelegramInitDataUser,
  verifyTelegramInitData,
} from "@/lib/telegram/verifyInitData";

type ProfileRow = {
  id: string;
  telegram_id: string;
  username: string | null;
  full_name: string | null;
  avatar_url: string | null;
  trust_score: number;
  last_login: string | null;
  created_at: string;
};

function buildFullName(user: TelegramInitDataUser): string | null {
  const fullName = [user.first_name, user.last_name].filter(Boolean).join(" ").trim();
  return fullName || null;
}

export async function resolveAndUpsertTelegramProfile(initData: string, botToken: string): Promise<{
  profile: ProfileRow | null;
  status: 200 | 401 | 500;
  error?: string;
}> {
  const isValid = verifyTelegramInitData(initData, botToken);
  if (!isValid) {
    return { profile: null, status: 401, error: "Invalid Telegram authentication data" };
  }

  const user = getTelegramUserFromInitData(initData);
  if (!user) {
    return { profile: null, status: 401, error: "Unable to parse Telegram user from initData" };
  }

  const payload = {
    telegram_id: String(user.id),
    username: user.username ?? null,
    full_name: buildFullName(user),
    avatar_url: user.photo_url ?? null,
    last_login: new Date().toISOString(),
  };

  const { data, error } = await supabaseAdmin
    .from("profiles")
    .upsert(payload, { onConflict: "telegram_id" })
    .select("*")
    .single();

  if (error || !data) {
    return { profile: null, status: 500, error: "Failed to upsert Telegram profile" };
  }

  return { profile: data as ProfileRow, status: 200 };
}

