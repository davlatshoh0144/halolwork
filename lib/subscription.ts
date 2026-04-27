import { USE_SUPABASE } from "@/lib/storageMode";
import { getSupabaseClient } from "@/lib/supabaseClient";

export type PlanId = "free" | "pro" | "business";
export type SubscriptionStatus =
  | "active"
  | "trialing"
  | "past_due"
  | "canceled"
  | "demo";

export type SubscriptionState = {
  planId: PlanId;
  status: SubscriptionStatus;
  currentPeriodStart: string | null;
  currentPeriodEnd: string | null;
  provider: string | null;
  providerCustomerId: string | null;
  providerSubscriptionId: string | null;
};

const FREE_PLAN_MONTHLY_LIMIT = 3;

type UsageByMonth = Record<string, number>;

function isPlanId(value: string): value is PlanId {
  return value === "free" || value === "pro" || value === "business";
}

function isSubscriptionStatus(value: string): value is SubscriptionStatus {
  return (
    value === "active" ||
    value === "trialing" ||
    value === "past_due" ||
    value === "canceled" ||
    value === "demo"
  );
}

function getCurrentMonthKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}`;
}

function getDefaultSubscriptionState(): SubscriptionState {
  return {
    planId: "free",
    status: "demo",
    currentPeriodStart: null,
    currentPeriodEnd: null,
    provider: "demo",
    providerCustomerId: null,
    providerSubscriptionId: null,
  };
}

function getPlanStorageKey(userId?: string) {
  return `halolwork_plan_${userId ?? "guest"}`;
}

function getUsageStorageKey(userId?: string) {
  return `halolwork_monthly_verifications_${userId ?? "guest"}`;
}

function getUsageMap(userId?: string): UsageByMonth {
  if (typeof window === "undefined") return {};

  try {
    const raw = window.localStorage.getItem(getUsageStorageKey(userId));
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return {};
    return parsed as UsageByMonth;
  } catch {
    return {};
  }
}

function setUsageMap(next: UsageByMonth, userId?: string) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(getUsageStorageKey(userId), JSON.stringify(next));
}

export async function getCurrentSubscription(userId?: string): Promise<SubscriptionState> {
  if (USE_SUPABASE && userId) {
    try {
      const client = getSupabaseClient();
      const { data, error } = await client
        .from("user_subscriptions")
        .select(
          "plan_id, status, current_period_start, current_period_end, provider, provider_customer_id, provider_subscription_id",
        )
        .eq("user_id", userId)
        .maybeSingle<{
          plan_id: string | null;
          status: string | null;
          current_period_start: string | null;
          current_period_end: string | null;
          provider: string | null;
          provider_customer_id: string | null;
          provider_subscription_id: string | null;
        }>();

      if (!error && data) {
        return {
          planId: data.plan_id && isPlanId(data.plan_id) ? data.plan_id : "free",
          status:
            data.status && isSubscriptionStatus(data.status) ? data.status : "demo",
          currentPeriodStart: data.current_period_start ?? null,
          currentPeriodEnd: data.current_period_end ?? null,
          provider: data.provider ?? "demo",
          providerCustomerId: data.provider_customer_id ?? null,
          providerSubscriptionId: data.provider_subscription_id ?? null,
        };
      }
    } catch {
      // Fall back to localStorage below.
    }
  }

  if (typeof window === "undefined") return getDefaultSubscriptionState();
  const value = window.localStorage.getItem(getPlanStorageKey(userId));
  return {
    ...getDefaultSubscriptionState(),
    planId: value && isPlanId(value) ? value : "free",
  };
}

export async function getCurrentPlan(userId?: string): Promise<PlanId> {
  const subscription = await getCurrentSubscription(userId);
  return subscription.planId;
}

export async function setCurrentPlan(planId: PlanId, userId?: string): Promise<void> {
  if (USE_SUPABASE && userId) {
    try {
      const client = getSupabaseClient();
      const { error } = await client.from("user_subscriptions").upsert(
        {
          user_id: userId,
          plan_id: planId,
          status: "demo",
          provider: "demo",
          current_period_start: null,
          current_period_end: null,
          provider_customer_id: null,
          provider_subscription_id: null,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id" },
      );
      if (!error) return;
    } catch {
      // Fallback to localStorage below.
    }
  }

  if (typeof window === "undefined") return;
  window.localStorage.setItem(getPlanStorageKey(userId), planId);
}

export async function getMonthlyVerificationCount(userId?: string): Promise<number> {
  const monthKey = getCurrentMonthKey();

  if (USE_SUPABASE && userId) {
    try {
      const client = getSupabaseClient();
      const { data, error } = await client
        .from("verification_usage")
        .select("usage_count")
        .eq("user_id", userId)
        .eq("usage_month", monthKey)
        .maybeSingle<{ usage_count: number | null }>();

      if (!error) {
        return data?.usage_count ?? 0;
      }
    } catch {
      // Fall back to localStorage below.
    }
  }

  const usage = getUsageMap(userId);
  return usage[monthKey] ?? 0;
}

export async function canCreateVerification(userId?: string): Promise<boolean> {
  const subscription = await getCurrentSubscription(userId);
  const plan = subscription.planId;
  if (plan === "pro" || plan === "business") return true;
  const count = await getMonthlyVerificationCount(userId);
  return count < FREE_PLAN_MONTHLY_LIMIT;
}

export async function incrementMonthlyVerificationCount(userId?: string): Promise<number> {
  const monthKey = getCurrentMonthKey();

  if (USE_SUPABASE && userId) {
    try {
      const client = getSupabaseClient();

      const { data: existing, error: readError } = await client
        .from("verification_usage")
        .select("usage_count")
        .eq("user_id", userId)
        .eq("usage_month", monthKey)
        .maybeSingle<{ usage_count: number | null }>();

      if (readError) {
        throw new Error(readError.message);
      }

      const nextCount = (existing?.usage_count ?? 0) + 1;
      const { error: upsertError } = await client.from("verification_usage").upsert(
        {
          user_id: userId,
          usage_month: monthKey,
          usage_count: nextCount,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id,usage_month" },
      );

      if (!upsertError) {
        return nextCount;
      }
    } catch {
      // Fall back to localStorage below.
    }
  }

  const usage = getUsageMap(userId);
  const nextCount = (usage[monthKey] ?? 0) + 1;
  usage[monthKey] = nextCount;
  setUsageMap(usage, userId);
  return nextCount;
}
