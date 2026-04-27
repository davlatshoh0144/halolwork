"use client";

import { useEffect, useState } from "react";

import TrustCard from "@/components/TrustCard";

type CardResponse = {
  name: string;
  trustScore: number;
  totalJobs: number;
  totalReviews: number;
  avgRating: number;
};

type PublicProfilePageProps = {
  params: {
    id: string;
  };
};

export default function PublicProfilePage({ params }: PublicProfilePageProps) {
  const userId = params.id;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [card, setCard] = useState<CardResponse | null>(null);

  useEffect(() => {
    const loadCard = async () => {
      setLoading(true);
      setError(null);
      setCard(null);

      try {
        const response = await fetch(`/api/profile/card?userId=${encodeURIComponent(userId)}`);
        const payload = (await response.json()) as CardResponse & { error?: string };
        if (!response.ok) {
          throw new Error(payload.error || "Failed to load trust card");
        }
        setCard(payload);
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    loadCard();
  }, [userId]);

  return (
    <main className="min-h-screen bg-slate-100 p-4">
      <div className="mx-auto w-full max-w-md">
        {loading ? <div className="rounded-2xl bg-white p-5 text-sm text-slate-600">Loading trust card...</div> : null}
        {error ? <div className="rounded-2xl bg-red-50 p-5 text-sm text-red-700">{error}</div> : null}
        {!loading && !error && !card ? <div className="rounded-2xl bg-white p-5 text-sm text-slate-700">Profile not found.</div> : null}
        {!loading && !error && card ? (
          <TrustCard
            userId={userId}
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

