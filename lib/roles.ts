import { getCurrentUser, type AuthUser } from "@/lib/authRepository";

export type UserRole = "user" | "admin";

export const DEMO_ADMIN_EMAIL = "admin@halolwork.demo";

export function getRoleFromEmail(email?: string | null): UserRole {
  if (!email) return "user";
  return email.trim().toLowerCase() === DEMO_ADMIN_EMAIL ? "admin" : "user";
}

export function getRoleForUser(user: AuthUser | null): UserRole {
  return getRoleFromEmail(user?.email);
}

export async function getCurrentUserRole(): Promise<UserRole> {
  const user = await getCurrentUser();
  return getRoleForUser(user);
}

export async function isCurrentUserAdmin(): Promise<boolean> {
  const role = await getCurrentUserRole();
  return role === "admin";
}