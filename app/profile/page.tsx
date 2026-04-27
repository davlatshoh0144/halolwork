"use client";

import { useEffect, useState } from "react";

import TrustCard from "@/components/TrustCard";
import { clearUser, setUser, useUser } from "@/lib/store/useUser";

type AuthResponse = {
  profile: {
    id: string;
    telegram_id: string;
    username: string | null;
    full_name: string | null;
  };
};

type CardResponse = {
  name: string;
  trustScore: number;
  totalJobs: number;
  totalReviews: number;
  avgRating: number;
};

function getTelegramInitData(): string {
  return window.Telegram?.WebApp?.initData || "";
}

const isDev = process.env.NODE_ENV === "development";
const devWorkerId = process.env.NEXT_PUBLIC_DEV_WORKER_ID || "";

export default function ProfilePage() {
  const user = useUser();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [card, setCard] = useState<CardResponse | null>(null);
  const [devBypass, setDevBypass] = useState(false);

  useEffect(() => {
    const loadCard = async () => {
      setError(null);
      setLoading(true);

      try {
        let userId = user.id;

        if (!userId) {
          const initData = getTelegramInitData();
          if (!initData) {
            if (isDev && devWorkerId) {
              setUser({
                id: devWorkerId,
                full_name: "Local Dev Worker",
                username: "dev_worker",
                telegram_id: "dev_local",
              });
              userId = devWorkerId;
              setDevBypass(true);
            } else {
              throw new Error("Telegram auth context is missing");
            }
          }

          if (initData) {
            const authResponse = await fetch("/api/auth", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ initData }),
            });
            const authPayload = (await authResponse.json()) as AuthResponse & { error?: string };
            if (!authResponse.ok) {
              throw new Error(authPayload.error || "Authentication failed");
            }

            setUser({
              id: authPayload.profile.id,
              full_name: authPayload.profile.full_name,
              username: authPayload.profile.username,
              telegram_id: authPayload.profile.telegram_id,
            });
            userId = authPayload.profile.id;
          }
        }

        if (!userId) {
          throw new Error("User ID is missing");
        }

        const cardResponse = await fetch(`/api/profile/card?userId=${encodeURIComponent(userId)}`);
        const cardPayload = (await cardResponse.json()) as CardResponse & { error?: string };
        if (!cardResponse.ok) {
          throw new Error(cardPayload.error || "Failed to load trust card");
        }
        setCard(cardPayload);
      } catch (loadError) {
        clearUser();
        setError(loadError instanceof Error ? loadError.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    loadCard();
  }, [user.id]);

  return (
    <main className="min-h-screen bg-slate-100 p-4">
      <div className="mx-auto w-full max-w-md">
        {devBypass ? (
          <div className="mb-3 rounded-lg bg-amber-100 px-3 py-2 text-sm font-medium text-amber-800">
            Development mode: Telegram auth is bypassed locally.
          </div>
        ) : null}
        {loading ? <div className="rounded-2xl bg-white p-5 text-sm text-slate-600">Loading trust card...</div> : null}
        {error ? <div className="rounded-2xl bg-red-50 p-5 text-sm text-red-700">{error}</div> : null}
        {!loading && !error && !card ? <div className="rounded-2xl bg-white p-5 text-sm text-slate-700">Profile not found.</div> : null}
        {!loading && !error && card && user.id ? (
          <TrustCard
            userId={user.id}
            name={card.name}
            trustScore={card.trustScore}
            totalJobs={card.totalJobs}
            totalReviews={card.totalReviews}
            avgRating={card.avgRating}
          />
        ) : null}
      </div>
    </main>
  );
}
