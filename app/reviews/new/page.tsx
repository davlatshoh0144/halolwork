"use client";

import { FormEvent, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useToast } from "@/components/ui/ToastProvider";
import { setUser, useUser } from "@/lib/store/useUser";

function getTelegramInitData(): string {
  return window.Telegram?.WebApp?.initData || "";
}

const isDev = process.env.NODE_ENV === "development";
const devWorkerId = process.env.NEXT_PUBLIC_DEV_WORKER_ID || "";

type ByTokenResponse = {
  id: string;
};

type ReviewResponse = {
  review: {
    id: string;
    transaction_id: string;
    rating: number;
    comment: string | null;
    photo_url: string | null;
    created_at: string;
  };
};

export default function NewReviewPage() {
  const searchParams = useSearchParams();
  const { error: toastError } = useToast();
  const user = useUser();
  const token = searchParams.get("token");
  const initialTransactionId = searchParams.get("transactionId");

  const [transactionId, setTransactionId] = useState(initialTransactionId || "");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [resolving, setResolving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successId, setSuccessId] = useState<string | null>(null);
  const [devBypass, setDevBypass] = useState(false);

  useEffect(() => {
    const initData = getTelegramInitData();
    if (!initData && isDev && devWorkerId && !user.id) {
      setUser({
        id: devWorkerId,
        full_name: "Local Dev Worker",
        username: "dev_worker",
        telegram_id: "dev_local",
      });
      setDevBypass(true);
    }
  }, [user.id]);

  useEffect(() => {
    const resolveTransactionId = async () => {
      if (initialTransactionId || !token) return;

      setResolving(true);
      setError(null);
      try {
        const response = await fetch(`/api/transactions/by-token?token=${encodeURIComponent(token)}`);
        const payload = (await response.json()) as ByTokenResponse & { error?: string };
        if (!response.ok) {
          throw new Error(payload.error || "Could not resolve transaction from token");
        }
        setTransactionId(payload.id);
      } catch (resolveError) {
        setError(resolveError instanceof Error ? resolveError.message : "Unknown error");
      } finally {
        setResolving(false);
      }
    };

    resolveTransactionId();
  }, [initialTransactionId, token]);

  const submitReview = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setSuccessId(null);

    try {
      const initData = getTelegramInitData();
      if (!initData) {
        if (isDev) {
          throw new Error("Local dev mode cannot submit review without Telegram initData.");
        }
        throw new Error("Telegram auth context is missing. Open this inside Telegram Mini App.");
      }

      if (!transactionId) {
        throw new Error("Transaction ID is missing");
      }

      const response = await fetch("/api/reviews/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          transactionId,
          rating,
          comment,
          photoUrl: photoUrl || undefined,
          initData,
        }),
      });

      const payload = (await response.json()) as ReviewResponse & { error?: string };
      if (!response.ok) {
        throw new Error(payload.error || "Failed to submit review");
      }

      setSuccessId(payload.review.id);
      setComment("");
      setPhotoUrl("");
      setRating(5);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unknown error");
      toastError(submitError instanceof Error ? submitError.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 p-4">
      <div className="mx-auto w-full max-w-md rounded-2xl bg-white p-5 shadow-sm">
        <h1 className="text-xl font-semibold text-slate-900">New Review</h1>
        <p className="mt-1 text-sm text-slate-600">Your review is tied to one confirmed transaction.</p>
        {devBypass ? (
          <p className="mt-2 rounded-lg bg-amber-100 px-3 py-2 text-sm font-medium text-amber-800">
            Development mode: Telegram auth is bypassed locally.
          </p>
        ) : null}

        {resolving ? <p className="mt-4 text-sm text-slate-600">Resolving transaction...</p> : null}

        {error ? <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}

        {successId ? (
          <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
            Review submitted successfully. Review ID: {successId}
          </div>
        ) : null}

        <form onSubmit={submitReview} className="mt-5 space-y-4">
          <div>
            <p className="mb-2 text-sm font-medium text-slate-700">Rating</p>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={`h-10 w-10 rounded-lg text-lg ${
                    rating >= star ? "bg-amber-400 text-white" : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {"\u2605"}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="comment">
              Comment
            </label>
            <textarea
              id="comment"
              rows={4}
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none ring-blue-500 focus:ring"
              placeholder="Share your experience..."
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="photoUrl">
              Photo URL (optional)
            </label>
            <input
              id="photoUrl"
              value={photoUrl}
              onChange={(event) => setPhotoUrl(event.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none ring-blue-500 focus:ring"
              placeholder="https://..."
            />
          </div>

          <button
            type="submit"
            disabled={loading || resolving}
            className="w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-60"
          >
            {loading ? "Submitting..." : "Submit Verified Review"}
          </button>
        </form>
      </div>
    </main>
  );
}
