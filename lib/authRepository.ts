import { USE_SUPABASE } from "@/lib/storageMode";
import { getSupabaseClient } from "@/lib/supabaseClient";

export type AuthUser = {
  id: string;
  email: string;
};

type LocalAuthUserRecord = {
  id: string;
  email: string;
  password: string;
};

const LOCAL_USERS_KEY = "halolwork_auth_users";
const LOCAL_CURRENT_USER_KEY = "halolwork_auth_current_user";

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function mapSupabaseUserToAuthUser(user: { id: string; email?: string | null }): AuthUser | null {
  if (!user.email) return null;
  return {
    id: user.id,
    email: user.email,
  };
}

function readLocalUsers(): LocalAuthUserRecord[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(LOCAL_USERS_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw) as LocalAuthUserRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function mapLocalRecordToAuthUser(record: LocalAuthUserRecord): AuthUser {
  return {
    id: record.id,
    email: record.email,
  };
}

function saveLocalUsers(users: LocalAuthUserRecord[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
}

function saveLocalCurrentUser(user: AuthUser | null) {
  if (typeof window === "undefined") return;

  if (!user) {
    window.localStorage.removeItem(LOCAL_CURRENT_USER_KEY);
    return;
  }

  window.localStorage.setItem(LOCAL_CURRENT_USER_KEY, JSON.stringify(user));
}

function readLocalCurrentUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(LOCAL_CURRENT_USER_KEY);
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as AuthUser;
    if (!parsed?.id || !parsed?.email) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function signUp(email: string, password: string) {
  if (USE_SUPABASE) {
    const client = getSupabaseClient();
    const { data, error } = await client.auth.signUp({ email, password });
    if (error) {
      throw new Error(error.message || "Could not sign up");
    }
    return data.user ? mapSupabaseUserToAuthUser(data.user) : null;
  }

  const normalizedEmail = normalizeEmail(email);
  const users = readLocalUsers();
  const existing = users.find((item) => normalizeEmail(item.email) === normalizedEmail);
  if (existing) {
    throw new Error("This email is already registered");
  }

  const id =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

  const nextUser: LocalAuthUserRecord = {
    id,
    email: normalizedEmail,
    password,
  };

  saveLocalUsers([nextUser, ...users]);

  const authUser: AuthUser = {
    id: nextUser.id,
    email: nextUser.email,
  };
  saveLocalCurrentUser(authUser);

  return authUser;
}

export async function signIn(email: string, password: string) {
  if (USE_SUPABASE) {
    const client = getSupabaseClient();
    const { data, error } = await client.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw new Error(error.message || "Could not sign in");
    }

    return data.user ? mapSupabaseUserToAuthUser(data.user) : null;
  }

  const normalizedEmail = normalizeEmail(email);
  const users = readLocalUsers();
  const user = users.find((item) => normalizeEmail(item.email) === normalizedEmail);

  if (!user || user.password !== password) {
    throw new Error("Invalid email or password");
  }

  const authUser: AuthUser = {
    id: user.id,
    email: user.email,
  };

  saveLocalCurrentUser(authUser);
  return authUser;
}

export async function signOut() {
  if (USE_SUPABASE) {
    const client = getSupabaseClient();
    const { error } = await client.auth.signOut();
    if (error) {
      throw new Error(error.message || "Could not sign out");
    }
    return;
  }

  saveLocalCurrentUser(null);
}

export async function getCurrentUser() {
  if (USE_SUPABASE) {
    const client = getSupabaseClient();
    const { data, error } = await client.auth.getUser();
    if (error || !data.user) return null;
    return mapSupabaseUserToAuthUser(data.user);
  }

  return readLocalCurrentUser();
}

export async function getAllKnownUsers(): Promise<AuthUser[]> {
  if (USE_SUPABASE) {
    return [];
  }

  return readLocalUsers().map(mapLocalRecordToAuthUser);
}
