"use client";

import Navbar from "@/components/Navbar";
import { mockJobRequests, type JobPostRecord } from "@/lib/marketplaceMvp";
import { getJobRequests } from "@/lib/jobsRepository";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

function formatDate(value: string, fallback: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return fallback;
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function JobsPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const [storedJobs, setStoredJobs] = useState<JobPostRecord[]>([]);
  const [loadError, setLoadError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isCancelled = false;

    async function loadJobs() {
      try {
        const jobs = await getJobRequests();
        if (!isCancelled) {
          setStoredJobs(jobs);
          setLoadError("");
          setIsLoading(false);
        }
      } catch {
        if (!isCancelled) {
          setStoredJobs([]);
          setLoadError(t("jobsLoadError"));
          setIsLoading(false);
        }
      }
    }

    void loadJobs();

    return () => {
      isCancelled = true;
    };
  }, [t]);

  const allJobs = useMemo(() => {
    const merged = [...storedJobs, ...mockJobRequests];
    const unique = merged.filter(
      (job, index, arr) => arr.findIndex((item) => item.id === job.id) === index,
    );

    return unique.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }, [storedJobs]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 right-[-10rem] h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="absolute -left-20 top-1/2 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-8 sm:px-8">
        <Navbar />

        <section className="space-y-2">
            <h1 className="font-[var(--font-heading)] text-3xl font-semibold sm:text-4xl">
              {t("jobsTitle")}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 sm:text-base">
              {t("jobsSubtitle")}
            </p>
        </section>

        {loadError && (
          <p className="rounded-2xl border border-rose-300/40 bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-100">
            {loadError}
          </p>
        )}

        {isLoading ? (
          <section className="grid gap-4 md:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={`job-skeleton-${index}`}
                className="h-52 animate-pulse rounded-3xl border border-slate-200 bg-white/70 dark:border-cyan-900/50 dark:bg-slate-900/40"
              />
            ))}
          </section>
        ) : (
          <section className="grid gap-4 md:grid-cols-2">
          {allJobs.map((job) => (
            <article
              key={job.id}
              role="link"
              tabIndex={0}
              onClick={() => router.push(`/jobs/${job.id}`)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  router.push(`/jobs/${job.id}`);
                }
              }}
              className="cursor-pointer rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_20px_80px_-30px_rgba(34,211,238,0.35)] transition hover:border-cyan-400/60 dark:border-cyan-900/50 dark:bg-slate-900/70 dark:shadow-[0_20px_80px_-30px_rgba(34,211,238,0.45)] dark:hover:border-cyan-300/45"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-[var(--font-heading)] text-xl font-semibold">
                    {job.jobTitle}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {job.category} / {job.city}
                  </p>
                </div>
                <span className="rounded-full border border-emerald-300/40 bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-300/30 dark:bg-emerald-400/10 dark:text-emerald-200">
                  {job.budget}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">{job.description}</p>

              <div className="mt-4 grid gap-2 text-sm">
                <p className="text-slate-600 dark:text-slate-300">
                  <span className="text-slate-500 dark:text-slate-400">{t("jobsContact")}:</span> {job.contactInfo}
                </p>
                <p className="text-slate-600 dark:text-slate-300">
                  <span className="text-slate-500 dark:text-slate-400">{t("jobsCreated")}:</span> {formatDate(job.createdAt, t("jobsUnknownDate"))}
                </p>
              </div>

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  router.push(`/jobs/${job.id}/apply`);
                }}
                className="mt-4 rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-[#042635] transition hover:bg-cyan-300"
              >
                {t("jobsApplyRespond")}
              </button>
            </article>
          ))}
          </section>
        )}

        {!isLoading && allJobs.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-600 dark:border-cyan-900/60 dark:bg-slate-900 dark:text-slate-300">
            <p className="font-semibold text-slate-800 dark:text-slate-100">{t("jobsEmpty")}</p>
            <p className="mt-2">No active requests right now. Check back soon or post a new job request.</p>
          </div>
        )}
      </main>
    </div>
  );
}
