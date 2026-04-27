"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { createJobApplication } from "@/lib/applicationsRepository";
import { getJobRequestById } from "@/lib/jobsRepository";
import { type JobPostRecord } from "@/lib/marketplaceMvp";
import { useLanguage } from "@/components/LanguageProvider";

type ApplicationFormState = {
  workerName: string;
  phoneOrTelegram: string;
  message: string;
  proposedPrice: string;
  estimatedTime: string;
};

const initialState: ApplicationFormState = {
  workerName: "",
  phoneOrTelegram: "",
  message: "",
  proposedPrice: "",
  estimatedTime: "",
};

export default function JobApplyPage() {
  const { t } = useLanguage();
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const jobId = params?.id ?? "";
  const [job, setJob] = useState<JobPostRecord | null>(null);
  const [isLoading, setIsLoading] = useState(Boolean(jobId));
  const [form, setForm] = useState<ApplicationFormState>(initialState);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isCancelled = false;

    async function loadJob() {
      if (!jobId) {
        setIsLoading(false);
        return;
      }

      try {
        const loadedJob = await getJobRequestById(jobId);
        if (!isCancelled) {
          setJob(loadedJob);
        }
      } catch {
        if (!isCancelled) {
          setJob(null);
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
  }, [jobId]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    try {
      await createJobApplication({
        jobId,
        workerName: form.workerName,
        phoneOrTelegram: form.phoneOrTelegram,
        message: form.message,
        proposedPrice: form.proposedPrice,
        estimatedTime: form.estimatedTime,
      });
      router.push(`/jobs/${jobId}`);
    } catch {
      setErrorMessage(t("jobsApplyError"));
    }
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
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {t("jobsApplyMissingMessage")}
            </p>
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
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-8 sm:px-8">
        <Navbar />

        <section className="space-y-2">
          <h1 className="font-[var(--font-heading)] text-3xl font-semibold sm:text-4xl">
            {t("jobsApplyTitle")}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            {t("jobsApplyFor")} <span className="text-cyan-700 dark:text-cyan-200">{job.jobTitle}</span>
          </p>
        </section>

        <form
          onSubmit={handleSubmit}
          className="max-w-4xl rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_80px_-30px_rgba(34,211,238,0.35)] dark:border-cyan-900/50 dark:bg-slate-900/70 dark:shadow-[0_20px_80px_-30px_rgba(34,211,238,0.45)]"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm">
              <span className="text-slate-600 dark:text-slate-300">{t("jobsApplyFieldWorkerName")}</span>
              <input
                required
                value={form.workerName}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, workerName: event.target.value }))
                }
                className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/30 dark:border-cyan-900/60 dark:bg-slate-900 dark:text-slate-100"
                placeholder={t("jobsApplyWorkerPlaceholder")}
              />
            </label>

            <label className="flex flex-col gap-2 text-sm">
              <span className="text-slate-600 dark:text-slate-300">{t("jobsApplyFieldPhone")}</span>
              <input
                required
                value={form.phoneOrTelegram}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    phoneOrTelegram: event.target.value,
                  }))
                }
                className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/30 dark:border-cyan-900/60 dark:bg-slate-900 dark:text-slate-100"
                placeholder={t("jobsApplyPhonePlaceholder")}
              />
            </label>

            <label className="flex flex-col gap-2 text-sm">
              <span className="text-slate-600 dark:text-slate-300">{t("jobsApplyFieldProposedPrice")}</span>
              <input
                required
                value={form.proposedPrice}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, proposedPrice: event.target.value }))
                }
                className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/30 dark:border-cyan-900/60 dark:bg-slate-900 dark:text-slate-100"
                placeholder={t("jobsApplyPricePlaceholder")}
              />
            </label>

            <label className="flex flex-col gap-2 text-sm">
              <span className="text-slate-600 dark:text-slate-300">{t("jobsApplyFieldEstimatedTime")}</span>
              <input
                required
                value={form.estimatedTime}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, estimatedTime: event.target.value }))
                }
                className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/30 dark:border-cyan-900/60 dark:bg-slate-900 dark:text-slate-100"
                placeholder={t("jobsApplyTimePlaceholder")}
              />
            </label>

            <label className="sm:col-span-2 flex flex-col gap-2 text-sm">
              <span className="text-slate-600 dark:text-slate-300">{t("jobsApplyFieldMessage")}</span>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, message: event.target.value }))
                }
                className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/30 dark:border-cyan-900/60 dark:bg-slate-900 dark:text-slate-100"
                placeholder={t("jobsApplyMessagePlaceholder")}
              />
            </label>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="submit"
              className="rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-[#042635] transition hover:bg-cyan-300"
            >
              {t("jobsApplySend")}
            </button>
            <Link
              href={`/jobs/${jobId}`}
              className="rounded-full border border-cyan-500/40 bg-cyan-50 px-4 py-3 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-100 dark:border-cyan-300/40 dark:bg-white/5 dark:text-cyan-100 dark:hover:bg-cyan-400/10"
            >
              {t("commonCancel")}
            </Link>
          </div>

          {errorMessage && (
            <p className="mt-4 rounded-2xl border border-rose-300/40 bg-rose-500/15 px-4 py-3 text-sm text-rose-700 dark:text-rose-100">
              {errorMessage}
            </p>
          )}
        </form>
      </main>
    </div>
  );
}
