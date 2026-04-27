"use client";

import { FormEvent, useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";

import { useToast } from "@/components/ui/ToastProvider";
import { logEvent } from "@/lib/analytics/logEvent";
import { clearUser, setUser, useUser } from "@/lib/store/useUser";

type CreateTransactionResponse = {
  transactionId: string;
  qrToken: string;
  miniAppDeepLink: string;
  botFallbackLink: string;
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

export default function NewTransactionPage() {
  const user = useUser();
  const { success, error: toastError } = useToast();
  const [serviceName, setServiceName] = useState("");
  const [amountUzs, setAmountUzs] = useState("");
  const [authLoading, setAuthLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CreateTransactionResponse | null>(null);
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
        await logEvent("auth_success", { page: "transactions_new" });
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

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      success(`${label} copied`);
      await logEvent("link_copied", { page: "transactions_new", label });
    } catch {
      toastError("Could not copy link");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      if (!user.id) {
        throw new Error("Authenticated user not found");
      }

      const response = await fetch("/api/transactions/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          workerId: user.id,
          serviceName,
          amountUzs: Number(amountUzs),
        }),
      });

      const payload = (await response.json()) as CreateTransactionResponse & { error?: string };

      if (!response.ok) {
        throw new Error(payload.error || "Failed to create transaction");
      }

      setResult(payload);
      setServiceName("");
      setAmountUzs("");
      success("Transaction created");
      await logEvent("transaction_created", { workerId: user.id });
    } catch (submitError) {
      const message = submitError instanceof Error ? submitError.message : "Unknown error";
      setError(message);
      toastError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 p-4">
      <div className="mx-auto w-full max-w-md rounded-2xl bg-white p-5 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Create Transaction</h1>
        <p className="mt-1 text-sm text-slate-600">Generate a proof link for client confirmation.</p>
        {devBypass ? (
          <p className="mt-2 rounded-lg bg-amber-100 px-3 py-2 text-sm font-medium text-amber-800">
            Development mode: Telegram auth is bypassed locally.
          </p>
        ) : null}
        {authLoading ? <p className="mt-2 text-sm text-slate-500">Checking session...</p> : null}
        {!authLoading && user.name ? <p className="mt-2 text-sm text-slate-700">Worker: {user.name}</p> : null}

        <form className="mt-5 space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="serviceName">
              Service Name
            </label>
            <input
              id="serviceName"
              className="h-12 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none ring-blue-500 focus:ring"
              placeholder="Apartment deep cleaning"
              value={serviceName}
              onChange={(event) => setServiceName(event.target.value)}
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="amountUzs">
              Amount UZS
            </label>
            <input
              id="amountUzs"
              type="number"
              min={1}
              className="h-12 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none ring-blue-500 focus:ring"
              placeholder="250000"
              value={amountUzs}
              onChange={(event) => setAmountUzs(event.target.value)}
              required
            />
          </div>

          {error ? <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}

          <button
            type="submit"
            disabled={loading || authLoading || !user.id}
            className="h-12 w-full rounded-xl bg-slate-900 px-4 text-base font-semibold text-white disabled:opacity-60"
          >
            {loading ? "Generating..." : "Generate Proof Link"}
          </button>
        </form>

        {result ? (
          <section className="mt-6 space-y-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm">
            <p className="font-semibold text-emerald-900">Transaction created successfully.</p>
            <p className="font-medium text-emerald-900">Scan this to confirm job</p>
            <div className="flex justify-center rounded-lg bg-white p-3">
              <QRCodeSVG value={result.miniAppDeepLink} size={200} />
            </div>
            <p className="break-all text-emerald-900">QR Token: {result.qrToken}</p>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={result.miniAppDeepLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg bg-emerald-600 px-3 py-3 text-center text-sm font-semibold text-white"
              >
                Open Mini App
              </a>
              <button
                type="button"
                onClick={() => void handleCopy(result.miniAppDeepLink, "Mini App link")}
                className="rounded-lg border border-emerald-700 px-3 py-3 text-sm font-semibold text-emerald-800"
              >
                Copy Link
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={result.botFallbackLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-slate-400 px-3 py-3 text-center text-sm font-semibold text-slate-800"
              >
                Telegram Fallback
              </a>
              <button
                type="button"
                onClick={() => void handleCopy(result.botFallbackLink, "Fallback link")}
                className="rounded-lg border border-slate-400 px-3 py-3 text-sm font-semibold text-slate-800"
              >
                Copy Fallback
              </button>
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
