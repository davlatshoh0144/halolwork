"use client";

import { useMemo, useState } from "react";
import { QRCodeSVG } from "qrcode.react";

import { logEvent } from "@/lib/analytics/logEvent";
import { useToast } from "@/components/ui/ToastProvider";

type TrustCardProps = {
  userId: string;
  name: string;
  trustScore: number;
  totalJobs: number;
  totalReviews: number;
  avgRating: number;
};

export default function TrustCard({ userId, name, trustScore, totalJobs, totalReviews, avgRating }: TrustCardProps) {
  const [showQr, setShowQr] = useState(false);
  const { success, error } = useToast();

  const score = Math.max(0, Math.min(100, Number(trustScore || 0)));
  const botUsername = process.env.NEXT_PUBLIC_TELEGRAM_BOT_USERNAME || "Trust_Layerbot";
  const profileDeepLink = `https://t.me/${botUsername}?startapp=profile_${userId}`;
  const hireDeepLink = `https://t.me/${botUsername}?startapp=hire_${userId}`;
  const isInTelegramWebApp = Boolean(window.Telegram?.WebApp?.openTelegramLink);
  const emptyState = totalJobs === 0 && totalReviews === 0;

  const shareText = useMemo(
    () =>
      `🔥 Trusted Worker: ${name}
Score: ${score}/100
Check profile: ${profileDeepLink}`,
    [name, profileDeepLink, score],
  );

  const shareLink = `https://t.me/share/url?url=${encodeURIComponent(profileDeepLink)}&text=${encodeURIComponent(shareText)}`;

  const handleShare = async () => {
    await logEvent("trust_card_share_clicked", { userId });
    if (isInTelegramWebApp) {
      window.Telegram?.WebApp?.openTelegramLink?.(shareLink);
      return;
    }

    window.open(shareLink, "_blank", "noopener,noreferrer");
    success("Share opened in Telegram");
  };

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      success(`${label} copied`);
      await logEvent("link_copied", { userId, label });
    } catch {
      error("Could not copy link");
    }
  };

  return (
    <section className="w-full rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Trust Card</p>
      <h1 className="mt-2 text-2xl font-bold text-slate-900">{name}</h1>

      <div className="mt-4 rounded-2xl bg-slate-50 p-4">
        <p className="text-sm text-slate-600">Trust Score</p>
        <p className="text-4xl font-bold text-slate-900">{score}</p>
        <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-200">
          <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${score}%` }} />
        </div>
      </div>

      {score > 80 ? (
        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-800">
          {"🟢 Highly Trusted"}
        </div>
      ) : null}

      {emptyState ? (
        <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-600">
          No verified jobs yet. Complete your first confirmed transaction to start building trust.
        </div>
      ) : null}

      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-xl font-semibold text-slate-900">{totalJobs}</p>
          <p className="text-xs text-slate-600">Jobs Done</p>
        </div>
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-xl font-semibold text-slate-900">{totalReviews}</p>
          <p className="text-xs text-slate-600">Reviews</p>
        </div>
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-xl font-semibold text-slate-900">{avgRating.toFixed(1)}</p>
          <p className="text-xs text-slate-600">Rating</p>
        </div>
      </div>

      <button
        type="button"
        onClick={handleShare}
        className="mt-5 w-full rounded-xl bg-slate-900 px-4 py-3.5 text-base font-semibold text-white"
      >
        {"📤 Share Trust Card"}
      </button>

      <button
        type="button"
        onClick={() => {
          void logEvent("hire_worker_clicked", { userId });
          window.open(hireDeepLink, "_blank", "noopener,noreferrer");
        }}
        className="mt-2 w-full rounded-xl bg-emerald-600 px-4 py-3.5 text-base font-semibold text-white"
      >
        {"🤝 Hire Worker"}
      </button>

      {!isInTelegramWebApp ? (
        <a
          href={profileDeepLink}
          target="_blank"
          rel="noreferrer"
          className="mt-2 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-center text-base font-semibold text-slate-800"
        >
          Open in Telegram
        </a>
      ) : null}

      <button
        type="button"
        onClick={() => setShowQr((value) => !value)}
        className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-base font-semibold text-slate-800"
      >
        {"🔳 Show My QR"}
      </button>

      {showQr ? (
        <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-center">
          <div className="mx-auto inline-flex rounded-xl bg-white p-3">
            <QRCodeSVG value={profileDeepLink} size={180} />
          </div>
          <p className="mt-2 break-all text-xs text-slate-600">{profileDeepLink}</p>
          <button
            type="button"
            onClick={() => void handleCopy(profileDeepLink, "Profile link")}
            className="mt-3 rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
          >
            Copy Profile Link
          </button>
        </div>
      ) : null}
    </section>
  );
}
