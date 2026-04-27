"use client";

import Navbar from "@/components/Navbar";
import AuthGuard from "@/components/AuthGuard";
import { FormEvent, Suspense, useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { useSearchParams } from "next/navigation";
import {
  createVerificationToken,
  type VerificationRecord,
} from "@/lib/verificationMvp";
import { getJobRequestById } from "@/lib/jobsRepository";
import { getJobApplicationById } from "@/lib/applicationsRepository";
import { createVerification } from "@/lib/verificationsRepository";
import { getCurrentUser, type AuthUser } from "@/lib/authRepository";
import { useLanguage } from "@/components/LanguageProvider";
import {
  canCreateVerification,
  getCurrentPlan,
  getMonthlyVerificationCount,
  incrementMonthlyVerificationCount,
} from "@/lib/subscription";

type FormState = {
  offerTitle: string;
  agencyName: string;
  country: string;
  contactInfo: string;
  amountRequested: string;
  notes: string;
  jobId: string;
  applicationId: string;
  workerName: string;
  clientName: string;
  workTitle: string;
};

type VerificationCardProps = {
  generatedLink: string;
};

const initialForm: FormState = {
  offerTitle: "",
  agencyName: "",
  country: "",
  contactInfo: "",
  amountRequested: "",
  notes: "",
  jobId: "",
  applicationId: "",
  workerName: "",
  clientName: "",
  workTitle: "",
};

function buildTrustItems(
  t: (key: "secure" | "trusted" | "realtime" | "reliable" | "cvEncryptedSafe" | "cvHalolworkVerified" | "cvInstantConfirmation" | "cvRecordStored") => string,
) {
  return [
    {
      title: t("secure"),
      description: t("cvEncryptedSafe"),
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <path
            d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3z"
            className="stroke-cyan-300"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      title: t("trusted"),
      description: t("cvHalolworkVerified"),
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" className="stroke-cyan-300" strokeWidth="1.8" />
          <path
            d="M8.5 12.5l2.3 2.3 4.7-5"
            className="stroke-teal-300"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      title: t("realtime"),
      description: t("cvInstantConfirmation"),
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <path
            d="M4 12h4l2-4 4 8 2-4h4"
            className="stroke-cyan-300"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      title: t("reliable"),
      description: t("cvRecordStored"),
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <path
            d="M6 6h12v12H6z"
            className="stroke-cyan-300"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 10h6M9 14h4"
            className="stroke-teal-300"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
  ];
}

function VerificationCard({ generatedLink }: VerificationCardProps) {
  const { t } = useLanguage();
  const trustItems = buildTrustItems(t);

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_15rem]">
      <div className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_24px_80px_-40px_rgba(34,211,238,0.45)] dark:border-cyan-900/50 dark:bg-gradient-to-br dark:from-slate-950 dark:via-slate-900 dark:to-slate-900 dark:shadow-[0_24px_80px_-40px_rgba(34,211,238,0.7)]">
        <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_1px_1px,rgba(45,212,191,0.45)_1px,transparent_0)] [background-size:14px_14px]" />
        <div className="pointer-events-none absolute -left-6 top-8 h-24 w-24 rounded-full bg-cyan-400/25 blur-2xl" />
        <div className="pointer-events-none absolute -right-6 top-16 h-28 w-28 rounded-full bg-teal-400/20 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-8 left-0 right-0 h-16 bg-gradient-to-r from-cyan-400/0 via-cyan-300/15 to-teal-300/0 blur-xl" />
        <div className="pointer-events-none absolute bottom-4 left-8 right-8 h-12 rounded-full border-t border-cyan-300/15" />

        <div className="relative flex flex-col items-center text-center">
          <div className="rounded-2xl border border-cyan-300/30 bg-cyan-400/10 p-2 shadow-[0_0_30px_-15px_rgba(34,211,238,0.9)]">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-cyan-200" fill="none" aria-hidden="true">
              <path
                d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3z"
                className="stroke-current"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9 12.3l2 2 4-4.2"
                className="stroke-current"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <h3 className="mt-3 font-[var(--font-heading)] text-2xl font-semibold text-cyan-800 dark:text-cyan-100">
            {t("scanToVerify")}
          </h3>
          <p className="mt-1 max-w-xs text-xs text-slate-600 dark:text-slate-300">
            {t("confirmCompletedWork")}
          </p>

          <div className="relative mt-5 flex justify-center">
            <div className="absolute -inset-2 rounded-3xl border border-cyan-300/30 shadow-[0_0_50px_-20px_rgba(45,212,191,0.95)]" />

            <span className="pointer-events-none absolute -left-2 -top-2 h-5 w-5 rounded-tl-md border-l-2 border-t-2 border-cyan-300/80" />
            <span className="pointer-events-none absolute -right-2 -top-2 h-5 w-5 rounded-tr-md border-r-2 border-t-2 border-cyan-300/80" />
            <span className="pointer-events-none absolute -bottom-2 -left-2 h-5 w-5 rounded-bl-md border-b-2 border-l-2 border-cyan-300/80" />
            <span className="pointer-events-none absolute -bottom-2 -right-2 h-5 w-5 rounded-br-md border-b-2 border-r-2 border-cyan-300/80" />

            <div className="relative rounded-2xl bg-white p-4 shadow-inner sm:p-5">
              <div className="h-[200px] w-[200px] sm:h-[220px] sm:w-[220px] lg:h-[260px] lg:w-[260px]">
                <QRCodeSVG
                  value={generatedLink}
                  size={260}
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-full border border-transparent bg-gradient-to-r from-cyan-400/40 to-teal-400/40 p-[1px] shadow-[0_0_30px_-14px_rgba(45,212,191,0.9)]">
            <span className="block rounded-full bg-cyan-50 px-3 py-1 text-[11px] font-semibold text-cyan-800 dark:bg-[#092135] dark:text-cyan-100">
              {t("cvPoweredBy")}
            </span>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 lg:h-full dark:border-cyan-900/50 dark:bg-slate-900/70">
        <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">{t("cvTrustSignals")}</p>
        <ul className="mt-3 space-y-2">
          {trustItems.map((item, index) => (
            <li
              key={item.title}
              className={`flex items-start gap-2 pb-2 ${
                index !== trustItems.length - 1 ? "border-b border-cyan-200/10" : ""
              }`}
            >
              <span className="mt-0.5 rounded-lg border border-cyan-300/30 bg-cyan-400/10 p-1.5 text-cyan-200">
                {item.icon}
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">{item.title}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CreateVerificationContent() {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const [form, setForm] = useState<FormState>(initialForm);
  const [generatedLink, setGeneratedLink] = useState("");
  const [currentPlan, setCurrentPlan] = useState<"free" | "pro" | "business">("free");
  const [monthlyCount, setMonthlyCount] = useState(0);
  const [limitMessage, setLimitMessage] = useState("");
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadSubscriptionState() {
      const currentUser = await getCurrentUser();
      if (!isMounted) return;
      setUser(currentUser);

      const [plan, count] = await Promise.all([
        getCurrentPlan(currentUser?.id),
        getMonthlyVerificationCount(currentUser?.id),
      ]);
      if (!isMounted) return;
      setCurrentPlan(plan);
      setMonthlyCount(count);
    }

    void loadSubscriptionState();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const jobId = searchParams.get("jobId") ?? "";
    const applicationId = searchParams.get("applicationId") ?? "";

    if (!jobId && !applicationId) return;

    let isCancelled = false;

    async function loadLinkedData() {
      let job = null;
      let application = null;

      try {
        job = jobId ? await getJobRequestById(jobId) : null;
      } catch {
        job = null;
      }

      try {
        application = applicationId ? await getJobApplicationById(applicationId) : null;
      } catch {
        application = null;
      }

      if (isCancelled) return;

      setForm((prev) => ({
        ...prev,
        jobId,
        applicationId,
        workerName: prev.workerName || application?.workerName || "",
        clientName: prev.clientName || job?.contactInfo || "",
        workTitle: prev.workTitle || job?.jobTitle || "",
        offerTitle: prev.offerTitle || job?.jobTitle || "",
        agencyName: prev.agencyName || application?.workerName || "",
        country: prev.country || job?.city || "",
        contactInfo: prev.contactInfo || application?.phoneOrTelegram || "",
        amountRequested: prev.amountRequested || application?.proposedPrice || "",
      }));
    }

    void loadLinkedData();

    return () => {
      isCancelled = true;
    };
  }, [searchParams]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLimitMessage("");

    if (!(await canCreateVerification(user?.id))) {
      const [plan, count] = await Promise.all([
        getCurrentPlan(user?.id),
        getMonthlyVerificationCount(user?.id),
      ]);
      setCurrentPlan(plan);
      setMonthlyCount(count);
      setLimitMessage(
        t("cvLimitReached"),
      );
      return;
    }

    const token = createVerificationToken();
    const record: VerificationRecord = {
      token,
      ...form,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    await createVerification(record);
    const updatedCount = await incrementMonthlyVerificationCount(user?.id);
    setMonthlyCount(updatedCount);
    setCurrentPlan(await getCurrentPlan(user?.id));

    const origin =
      typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
    setGeneratedLink(`${origin}/verify/${token}`);
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 right-[-12rem] h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" />
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-8 sm:px-8">
        <Navbar />

        <section className="space-y-2">
          <h1 className="font-[var(--font-heading)] text-3xl font-semibold sm:text-4xl">
            {t("createVerification")}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            {t("cvSubtitle")}
          </p>
          <p className="text-xs text-cyan-700 dark:text-cyan-200">
            {currentPlan === "free"
              ? t("cvFreeUsage").replace("{count}", String(monthlyCount))
              : t("cvUnlimitedUsage").replace("{plan}", currentPlan === "pro" ? t("planProName") : t("planBusinessName"))}
          </p>
          {limitMessage && (
            <p className="rounded-2xl border border-amber-400/40 bg-amber-300/10 px-3 py-2 text-sm text-amber-700 dark:text-amber-200">
              {limitMessage}
            </p>
          )}
        </section>

        <AuthGuard>
          <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_80px_-30px_rgba(34,211,238,0.35)] dark:border-cyan-900/50 dark:bg-slate-900/70 dark:shadow-[0_20px_80px_-30px_rgba(34,211,238,0.45)]"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { key: "jobId", label: t("cvJobIdOptional") },
                  { key: "applicationId", label: t("cvApplicationIdOptional") },
                  { key: "workerName", label: t("cvWorkerNameOptional") },
                  { key: "clientName", label: t("cvClientNameOptional") },
                  { key: "workTitle", label: t("cvWorkTitleOptional") },
                  { key: "offerTitle", label: t("cvOfferTitleOptional") },
                  { key: "agencyName", label: t("cvAgencyNameOptional") },
                  { key: "country", label: t("cvCityOptional") },
                  { key: "contactInfo", label: t("cvContactInfoOptional") },
                  { key: "amountRequested", label: t("cvAmountPaidOptional") },
                ].map((field) => (
                  <label key={field.key} className="flex flex-col gap-2 text-sm">
                    <span className="text-slate-600 dark:text-slate-300">{field.label}</span>
                    <input
                      value={form[field.key as keyof FormState]}
                      onChange={(event) =>
                        setForm((prev) => ({
                          ...prev,
                          [field.key]: event.target.value,
                        }))
                      }
                      className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/30 dark:border-cyan-900/60 dark:bg-slate-900 dark:text-slate-100"
                      placeholder={field.label}
                    />
                  </label>
                ))}
                <label className="sm:col-span-2 flex flex-col gap-2 text-sm">
                  <span className="text-slate-600 dark:text-slate-300">{t("cvNotes")}</span>
                  <textarea
                    value={form.notes}
                    onChange={(event) =>
                      setForm((prev) => ({
                        ...prev,
                        notes: event.target.value,
                      }))
                    }
                    rows={4}
                    className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/30 dark:border-cyan-900/60 dark:bg-slate-900 dark:text-slate-100"
                    placeholder={t("cvNotesPlaceholder")}
                  />
                </label>
              </div>
              <button
                type="submit"
                className="mt-6 rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-[#042635] transition hover:bg-cyan-300"
              >
                {t("cvGenerateLink")}
              </button>
            </form>

            <aside className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-cyan-900/50 dark:bg-slate-900/70">
              <h2 className="font-[var(--font-heading)] text-2xl font-semibold">
                {t("cvGeneratedOutput")}
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {t("cvOutputHelp")}
              </p>
              {generatedLink ? (
                <div className="mt-5 space-y-4">
                  <div className="rounded-2xl border border-slate-300 bg-white p-4 dark:border-cyan-900/60 dark:bg-slate-900">
                    <p className="text-xs uppercase tracking-wide text-cyan-300">
                      {t("cvVerificationLink")}
                    </p>
                    <a
                      href={generatedLink}
                      className="mt-2 block break-all text-sm text-cyan-700 underline underline-offset-4 dark:text-cyan-200"
                    >
                      {generatedLink}
                    </a>
                  </div>

                  <VerificationCard generatedLink={generatedLink} />
                </div>
              ) : (
                <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500 dark:border-cyan-900/60 dark:bg-slate-900 dark:text-slate-400">
                  {t("cvNoVerificationYet")}
                </div>
              )}
            </aside>
          </section>
        </AuthGuard>
      </main>
    </div>
  );
}

export default function CreateVerificationPage() {
  const { t } = useLanguage();

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 px-4 py-8 text-slate-950 dark:bg-slate-950 dark:text-white sm:px-8">
          <main className="mx-auto flex w-full max-w-6xl flex-col gap-8">
            <Navbar />
            <section className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-cyan-900/50 dark:bg-slate-900/70">
              <p className="text-slate-600 dark:text-slate-300">{t("cvLoadingForm")}</p>
            </section>
          </main>
        </div>
      }
    >
      <CreateVerificationContent />
    </Suspense>
  );
}
