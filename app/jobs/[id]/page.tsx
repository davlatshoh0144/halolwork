"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import {
  mockJobRequests,
  type JobApplicationRecord,
  type JobPostRecord,
} from "@/lib/marketplaceMvp";
import { getJobRequestById } from "@/lib/jobsRepository";
import { deleteJobRequestById } from "@/lib/jobsRepository";
import { getApplicationsByJobId } from "@/lib/applicationsRepository";
import { useLanguage } from "@/components/LanguageProvider";
import { getCurrentUser, type AuthUser } from "@/lib/authRepository";
import { createConversation } from "@/lib/chatRepository";

function extractTelegramUsername(value: string) {
  const match = value.match(/(?:^|[\s,;])@([a-zA-Z0-9_]{5,})/) ??
    value.match(/t\.me\/([a-zA-Z0-9_]{5,})/i);
  return match ? match[1] : null;
}

function formatDate(value: string, fallback: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return fallback;
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function JobDetailPage() {
  const { t } = useLanguage();
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params?.id ?? "";
  const [storedJob, setStoredJob] = useState<JobPostRecord | null>(null);
  const [applications, setApplications] = useState<JobApplicationRecord[]>([]);
  const [isLoading, setIsLoading] = useState(Boolean(id));
  const [copiedContact, setCopiedContact] = useState("");
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    let isCancelled = false;

    async function loadUser() {
      const user = await getCurrentUser();
      if (!isCancelled) {
        setCurrentUser(user);
      }
    }

    void loadUser();

    return () => {
      isCancelled = true;
    };
  }, []);

  useEffect(() => {
    let isCancelled = false;

    async function loadJob() {
      if (!id) {
        setIsLoading(false);
        return;
      }

      try {
        const job = await getJobRequestById(id);
        if (!isCancelled) {
          setStoredJob(job);
        }
      } catch {
        if (!isCancelled) {
          setStoredJob(null);
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadJob();

    return () => {
      isCancelled = true;
    };
  }, [id]);

  useEffect(() => {
    let isCancelled = false;

    async function loadApplications() {
      if (!id) {
        if (!isCancelled) {
          setApplications([]);
        }
        return;
      }

      try {
        const loadedApplications = await getApplicationsByJobId(id);
        if (!isCancelled) {
          setApplications(loadedApplications);
        }
      } catch {
        if (!isCancelled) {
          setApplications([]);
        }
      }
    }

    void loadApplications();

    return () => {
      isCancelled = true;
    };
  }, [id]);

  const mockJob = mockJobRequests.find((job) => job.id === id) ?? null;
  const job = storedJob ?? mockJob;
  const jobTelegram = job ? extractTelegramUsername(job.contactInfo) : null;

  async function handleCopyContact(value: string) {
    if (!value || typeof navigator === "undefined" || !navigator.clipboard) return;
    await navigator.clipboard.writeText(value);
    setCopiedContact(value);
    setTimeout(() => setCopiedContact(""), 1400);
  }

  async function handleDeleteJob() {
    if (!job) return;
    await deleteJobRequestById(job.id);
    window.location.href = "/jobs";
  }

  async function handleOpenConversation(targetUserId: string, relatedJobId?: string) {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      router.push("/login");
      return;
    }

    const conversation = await createConversation(
      currentUser.id,
      targetUserId,
      relatedJobId,
    );
    router.push(`/chat/${conversation.id}`);
  }

  if (!job && isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-8 text-slate-950 dark:bg-slate-950 dark:text-white sm:px-8">
        <main className="mx-auto flex w-full max-w-6xl flex-col gap-8">
          <Navbar />
          <section className="max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 dark:border-cyan-900/50 dark:bg-slate-900/70">
            <h1 className="font-[var(--font-heading)] text-3xl font-semibold">
              {t("jobsLoadingDetails")}
            </h1>
          </section>
        </main>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-8 text-slate-950 dark:bg-slate-950 dark:text-white sm:px-8">
        <main className="mx-auto flex w-full max-w-6xl flex-col gap-8">
          <Navbar />
          <section className="max-w-3xl rounded-3xl border border-rose-300/40 bg-white p-6 dark:bg-slate-900/70">
            <h1 className="font-[var(--font-heading)] text-3xl font-semibold">{t("jobsNotFound")}</h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{t("jobsMissingMessage")}</p>
            <Link
              href="/jobs"
              className="mt-4 inline-flex rounded-full border border-cyan-500/40 bg-cyan-50 px-4 py-2 text-sm text-cyan-800 hover:bg-cyan-100 dark:border-cyan-300/40 dark:bg-white/5 dark:text-cyan-100 dark:hover:bg-cyan-400/10"
            >
              {t("jobsBack")}
            </Link>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 right-[-10rem] h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="absolute -left-16 top-1/2 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-8 sm:px-8">
        <Navbar />

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_80px_-30px_rgba(34,211,238,0.35)] dark:border-cyan-900/50 dark:bg-slate-900/70 dark:shadow-[0_20px_80px_-30px_rgba(34,211,238,0.45)]">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="font-[var(--font-heading)] text-3xl font-semibold sm:text-4xl">
                {job.jobTitle}
              </h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {job.category} / {job.city}
              </p>
            </div>
            <span className="rounded-full border border-emerald-300/40 bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-300/30 dark:bg-emerald-400/10 dark:text-emerald-200">
              {job.budget}
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200">{job.description}</p>

          <div className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-cyan-900/60 dark:bg-slate-900">
              <p className="text-xs text-slate-500 dark:text-slate-400">{t("jobsContactInfo")}</p>
              <p className="mt-1 font-semibold text-slate-900 dark:text-slate-100">{job.contactInfo}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => void handleCopyContact(job.contactInfo)}
                  className="rounded-full border border-cyan-500/40 bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800 transition hover:bg-cyan-100 dark:border-cyan-300/40 dark:bg-white/5 dark:text-cyan-100 dark:hover:bg-cyan-400/10"
                >
                  {copiedContact === job.contactInfo ? "Copied" : "Copy contact"}
                </button>
                {jobTelegram && (
                  <a
                    href={`https://t.me/${jobTelegram}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-emerald-400/50 bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-200 dark:border-emerald-300/40 dark:bg-emerald-300/10 dark:text-emerald-100 dark:hover:bg-emerald-300/20"
                  >
                    Open Telegram
                  </a>
                )}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-cyan-900/60 dark:bg-slate-900">
              <p className="text-xs text-slate-500 dark:text-slate-400">{t("jobsCreatedShort")}</p>
              <p className="mt-1 font-semibold text-slate-900 dark:text-slate-100">{formatDate(job.createdAt, t("jobsUnknownDate"))}</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href={`/jobs/${job.id}/apply`}
              className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-[#042635] transition hover:bg-cyan-300"
            >
              {t("jobsApplyRespond")}
            </Link>
            <Link
              href="/jobs"
              className="rounded-full border border-cyan-500/40 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-100 dark:border-cyan-300/40 dark:bg-white/5 dark:text-cyan-100 dark:hover:bg-cyan-400/10"
            >
              {t("jobsBack")}
            </Link>
            {job.userId && (
              <button
                type="button"
                onClick={() => void handleOpenConversation(job.userId!, job.id)}
                className="rounded-full border border-cyan-500/40 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-100 dark:border-cyan-300/40 dark:bg-white/5 dark:text-cyan-100 dark:hover:bg-cyan-400/10"
              >
                Message
              </button>
            )}
            {job.userId && currentUser?.id === job.userId && (
              <button
                type="button"
                onClick={() => void handleDeleteJob()}
                className="rounded-full border border-rose-400/40 bg-rose-100 px-4 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-200 dark:border-rose-300/40 dark:bg-rose-200/10 dark:text-rose-100"
              >
                Delete Job
              </button>
            )}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-[var(--font-heading)] text-2xl font-semibold">{t("jobsApplications")}</h2>
          {applications.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-5 text-sm text-slate-600 dark:border-cyan-900/60 dark:bg-slate-900 dark:text-slate-300">
              <p className="font-semibold text-slate-800 dark:text-slate-100">{t("jobsNoApplications")}</p>
              <p className="mt-2">Share this job link with workers to receive your first application.</p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {applications.map((application) => (
                <article
                  key={application.id}
                  className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-cyan-900/50 dark:bg-slate-900/70"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-[var(--font-heading)] text-lg font-semibold text-emerald-700 dark:text-emerald-100">
                      {application.workerName}
                    </h3>
                    <span className="rounded-full border border-cyan-500/30 bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-700 dark:border-cyan-300/30 dark:bg-cyan-400/10 dark:text-cyan-200">
                      {application.proposedPrice}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {application.message}
                  </p>

                  <div className="mt-4 grid gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <p>
                      <span className="text-slate-500 dark:text-slate-400">{t("jobsPhoneTelegram")}:</span>{" "}
                      {application.phoneOrTelegram}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => void handleCopyContact(application.phoneOrTelegram)}
                        className="rounded-full border border-cyan-500/40 bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800 transition hover:bg-cyan-100 dark:border-cyan-300/40 dark:bg-white/5 dark:text-cyan-100 dark:hover:bg-cyan-400/10"
                      >
                        {copiedContact === application.phoneOrTelegram ? "Copied" : "Copy contact"}
                      </button>
                      {extractTelegramUsername(application.phoneOrTelegram) && (
                        <a
                          href={`https://t.me/${extractTelegramUsername(application.phoneOrTelegram)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-full border border-emerald-400/50 bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-200 dark:border-emerald-300/40 dark:bg-emerald-300/10 dark:text-emerald-100 dark:hover:bg-emerald-300/20"
                        >
                          Open Telegram
                        </a>
                      )}
                    </div>
                    <p>
                      <span className="text-slate-500 dark:text-slate-400">{t("jobsEstimatedTime")}:</span>{" "}
                      {application.estimatedTime}
                    </p>
                    <p>
                      <span className="text-slate-500 dark:text-slate-400">{t("jobsApplied")}:</span>{" "}
                      {formatDate(application.createdAt, t("jobsUnknownDate"))}
                    </p>
                  </div>

                  <Link
                    href={`/create-verification?jobId=${job.id}&applicationId=${application.id}`}
                    className="mt-4 inline-flex rounded-full border border-cyan-500/40 bg-cyan-100 px-4 py-2 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-200 dark:border-cyan-300/40 dark:bg-cyan-400/10 dark:text-cyan-100 dark:hover:bg-cyan-400/20"
                  >
                    {t("jobsCreateQrVerification")}
                  </Link>
                  {application.userId && (
                    <button
                      type="button"
                      onClick={() =>
                        void handleOpenConversation(application.userId!, job.id)
                      }
                      className="mt-2 inline-flex rounded-full border border-cyan-500/40 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-100 dark:border-cyan-300/40 dark:bg-white/5 dark:text-cyan-100 dark:hover:bg-cyan-400/10"
                    >
                      Message
                    </button>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
