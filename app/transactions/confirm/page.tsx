"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { useToast } from "@/components/ui/ToastProvider";
import { logEvent } from "@/lib/analytics/logEvent";
import { clearUser, setUser, useUser } from "@/lib/store/useUser";

type TransactionPreview = {
  id: string;
  worker_id: string;
  service_name: string;
  amount_uzs: number;
  status: "pending" | "confirmed" | "disputed" | "expired";
  worker_name: string;
};

type ConfirmResponse = {
  success: boolean;
  transaction: {
    id: string;
    status: string;
    client_id: string;
    confirmed_at: string;
  };
};

type AuthResponse = {
  profile: {
    id: string;
    telegram_id: string;
    username: string | null;
    full_name: string | null;
  };
};

function getTelegramInitData(): string {
  return window.Telegram?.WebApp?.initData || "";
}

const isDev = process.env.NODE_ENV === "development";
const devWorkerId = process.env.NEXT_PUBLIC_DEV_WORKER_ID || "";

export default function ConfirmTransactionPage() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const user = useUser();
  const { success: toastSuccess, error: toastError } = useToast();

  const [preview, setPreview] = useState<TransactionPreview | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [loadingPreview, setLoadingPreview] = useState(true);
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [transactionId, setTransactionId] = useState<string | null>(null);
  const [devBypass, setDevBypass] = useState(false);

  useEffect(() => {
    const authenticate = async () => {
      if (user.id) {
        setAuthLoading(false);
        return;
      }

      const initData = getTelegramInitData();
      if (!initData) {
        if (isDev && devWorkerId) {
          setUser({
            id: devWorkerId,
            full_name: "Local Dev Worker",
            username: "dev_worker",
            telegram_id: "dev_local",
          });
          setDevBypass(true);
          setAuthLoading(false);
        } else {
          const message = "Telegram auth context is missing. Open this inside Telegram Mini App.";
          setError(message);
          toastError(message);
          setAuthLoading(false);
        }
        return;
      }

      try {
        const response = await fetch("/api/auth", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ initData }),
        });
        const payload = (await response.json()) as AuthResponse & { error?: string };
        if (!response.ok) {
          throw new Error(payload.error || "Authentication failed");
        }
        setUser({
          id: payload.profile.id,
          full_name: payload.profile.full_name,
          username: payload.profile.username,
          telegram_id: payload.profile.telegram_id,
        });
      } catch (authError) {
        clearUser();
        const message = authError instanceof Error ? authError.message : "Unknown auth error";
        setError(message);
        toastError(message);
      } finally {
        setAuthLoading(false);
      }
    };

    void authenticate();
  }, [toastError, user.id]);

  useEffect(() => {
    const loadPreview = async () => {
      if (!token) {
        setError("Missing token");
        setLoadingPreview(false);
        return;
      }

      setError(null);
      setLoadingPreview(true);
      try {
        const response = await fetch(`/api/transactions/by-token?token=${encodeURIComponent(token)}`);
        const payload = (await response.json()) as TransactionPreview & { error?: string };
        if (!response.ok) {
          throw new Error(payload.error || "Failed to load transaction");
        }

        setPreview(payload);
        await logEvent("transaction_preview_loaded", { token });
      } catch (previewError) {
        const message = previewError instanceof Error ? previewError.message : "Unknown error";
        setError(message);
        toastError(message);
      } finally {
        setLoadingPreview(false);
      }
    };

    void loadPreview();
  }, [toastError, token]);

  const isAlreadyConfirmed = preview?.status === "confirmed" || success;
  const isWorker = useMemo(() => Boolean(user.id && preview?.worker_id && preview.worker_id === user.id), [preview?.worker_id, user.id]);
  const canConfirm = useMemo(
    () => !authLoading && preview?.status === "pending" && !success && !isWorker,
    [authLoading, preview?.status, success, isWorker],
  );

  const handleConfirm = async () => {
    setConfirming(true);
    setError(null);

    try {
      const initData = getTelegramInitData();
      if (!initData) {
        if (isDev) {
          throw new Error("Local dev mode cannot confirm transaction without Telegram initData.");
        }
        throw new Error("Telegram auth context is missing. Open this inside Telegram Mini App.");
      }

      const response = await fetch("/api/transactions/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          qrToken: token,
          initData,
        }),
      });

      const payload = (await response.json()) as ConfirmResponse & { error?: string };
      if (!response.ok) {
        throw new Error(payload.error || "Failed to confirm transaction");
      }

      setSuccess(true);
      setTransactionId(payload.transaction.id);
      setPreview((current) => (current ? { ...current, status: "confirmed" } : current));
      toastSuccess("Transaction confirmed");
      await logEvent("transaction_confirmed", { transactionId: payload.transaction.id });
    } catch (confirmError) {
      const message = confirmError instanceof Error ? confirmError.message : "Unknown error";
      setError(message);
      toastError(message);
    } finally {
      setConfirming(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 p-4">
      <div className="mx-auto w-full max-w-md rounded-2xl bg-white p-5 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Confirm Transaction</h1>
        <p className="mt-1 text-sm text-slate-600">Verify the work before leaving a review.</p>
        {devBypass ? (
          <p className="mt-2 rounded-lg bg-amber-100 px-3 py-2 text-sm font-medium text-amber-800">
            Development mode: Telegram auth is bypassed locally.
          </p>
        ) : null}
        {authLoading ? <p className="mt-2 text-sm text-slate-500">Checking session...</p> : null}

        {loadingPreview ? <p className="mt-5 text-sm text-slate-600">Loading transaction...</p> : null}

        {error ? <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}

        {preview ? (
          <section className="mt-5 space-y-2 rounded-xl border border-slate-200 p-4 text-sm text-slate-800">
            <p>
              <span className="font-medium">Worker:</span> {preview.worker_name}
            </p>
            <p>
              <span className="font-medium">Service:</span> {preview.service_name}
            </p>
            <p>
              <span className="font-medium">Price:</span> {Number(preview.amount_uzs).toLocaleString()} UZS
            </p>
            <p>
              <span className="font-medium">Status:</span> {preview.status}
            </p>
          </section>
        ) : null}

        {isAlreadyConfirmed ? (
          <button
            type="button"
            disabled
            className="mt-5 h-12 w-full rounded-xl bg-slate-400 px-4 text-base font-semibold text-white"
          >
            Already confirmed
          </button>
        ) : null}

        {isWorker ? (
          <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
            You cannot confirm your own transaction as the worker.
          </p>
        ) : null}

        {!isAlreadyConfirmed ? (
          <button
            type="button"
            onClick={handleConfirm}
            disabled={confirming || !canConfirm}
            className="mt-5 h-12 w-full rounded-xl bg-emerald-600 px-4 text-base font-semibold text-white disabled:opacity-60"
          >
            {confirming ? "Confirming..." : "✅ Confirm Job Done"}
          </button>
        ) : null}

        {success && transactionId ? (
          <section className="mt-5 space-y-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm">
            <p className="font-medium text-emerald-900">Job confirmed. You can now submit one verified review.</p>
            <Link
              href={`/reviews/new?transactionId=${encodeURIComponent(transactionId)}&token=${encodeURIComponent(token)}`}
              className="block h-12 rounded-lg bg-emerald-700 px-3 py-3 text-center text-base font-semibold text-white"
            >
              Leave Review
            </Link>
          </section>
        ) : null}
      </div>
    </main>
  );
}
