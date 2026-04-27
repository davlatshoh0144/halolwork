"use client";

import Navbar from "@/components/Navbar";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  normalizeVerificationStatus,
  type VerificationRecord,
  type VerificationStatus,
} from "@/lib/verificationMvp";
import {
  getVerificationByToken,
  updateVerificationStatus,
} from "@/lib/verificationsRepository";
import { getJobApplicationById } from "@/lib/applicationsRepository";
import { getJobRequestById } from "@/lib/jobsRepository";
import { useLanguage } from "@/components/LanguageProvider";

export default function VerifyTokenPage() {
  const { t } = useLanguage();
  const params = useParams<{ token: string }>();
  const token = params?.token ?? "";
  const [record, setRecord] = useState<VerificationRecord | null>(null);
  const [linkedJobTitle, setLinkedJobTitle] = useState("");
  const [linkedApplicationWorker, setLinkedApplicationWorker] =
    useState("");
  const [isLoading, setIsLoading] = useState(Boolean(token));
  const [actionMessage, setActionMessage] = useState("");

  useEffect(() => {
    let isCancelled = false;

    async function loadVerification() {
      if (!token) {
        if (!isCancelled) {
          setRecord(null);
          setIsLoading(false);
        }
        return;
      }

      try {
        const loadedRecord = await getVerificationByToken(token);
        if (!isCancelled) {
          setRecord(loadedRecord);
        }
      } catch {
        if (!isCancelled) {
          setRecord(null);
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadVerification();

    return () => {
      isCancelled = true;
    };
  }, [token]);

  useEffect(() => {
    let isCancelled = false;

    async function loadLinkedData() {
      if (!record) {
        if (!isCancelled) {
          setLinkedJobTitle(t("verifyNotConnected"));
          setLinkedApplicationWorker(t("verifyNotProvided"));
        }
        return;
      }

      let nextJobTitle = t("verifyNotConnected");
      let nextWorkerFromApplication = t("verifyNotProvided");

      if (record.jobId) {
        try {
          const linkedJob = await getJobRequestById(record.jobId);
          if (linkedJob?.jobTitle) {
            nextJobTitle = linkedJob.jobTitle;
          }
        } catch {
          nextJobTitle = t("verifyNotConnected");
        }
      }

      if (record.applicationId) {
        try {
          const linkedApplication = await getJobApplicationById(record.applicationId);
          if (linkedApplication?.workerName) {
            nextWorkerFromApplication = linkedApplication.workerName;
          }
        } catch {
          nextWorkerFromApplication = t("verifyNotProvided");
        }
      }

      if (!isCancelled) {
        setLinkedJobTitle(nextJobTitle);
        setLinkedApplicationWorker(nextWorkerFromApplication);
      }
    }

    void loadLinkedData();

    return () => {
      isCancelled = true;
    };
  }, [record, t]);

  const normalizedStatus = record ? normalizeVerificationStatus(record.status) : "pending";

  const statusStyle = useMemo(() => {
    if (!record) return "bg-slate-700 text-slate-100";
    if (normalizedStatus === "completed") return "bg-emerald-500/20 text-emerald-200";
    if (normalizedStatus === "suspicious") return "bg-rose-500/20 text-rose-200";
    return "bg-cyan-500/20 text-cyan-200";
  }, [normalizedStatus, record]);

  const workerName =
    record?.workerName || linkedApplicationWorker || record?.agencyName || t("verifyNotProvided");
  const clientName = record?.clientName || record?.contactInfo || t("verifyNotProvided");
  const workTitle = record?.workTitle || record?.offerTitle || t("verifyNotProvided");

  async function setStatus(status: VerificationStatus) {
    if (!token) return;

    try {
      const updatedRecord = await updateVerificationStatus(token, status);
      if (updatedRecord) {
        setRecord(updatedRecord);
      }

      if (normalizeVerificationStatus(status) === "completed") {
        setActionMessage(t("verifyCompletedSaved"));
      } else if (normalizeVerificationStatus(status) === "suspicious") {
        setActionMessage(t("verifySuspiciousSaved"));
      } else {
        setActionMessage(t("verifyUpdated"));
      }
    } catch {
      setActionMessage(t("verifyUpdateError"));
    }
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
            {t("verifyTitle")}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            {t("verifySubtitle")}
          </p>
        </section>

        <section className="max-w-4xl rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_80px_-30px_rgba(34,211,238,0.35)] dark:border-cyan-900/50 dark:bg-slate-900/70 dark:shadow-[0_20px_80px_-30px_rgba(34,211,238,0.45)]">
          {isLoading ? (
            <p className="text-slate-600 dark:text-slate-300">{t("verifyLoadingData")}</p>
          ) : !record ? (
            <div className="space-y-4">
              <p className="text-lg font-semibold text-rose-700 dark:text-rose-200">
                {t("verifyNotFound")}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {t("verifyNotFoundMessage")}
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-slate-600 dark:text-slate-300">{t("verifyTokenLabel")}: {record.token}</p>
                <span className={`rounded-full px-4 py-1 text-sm font-semibold ${statusStyle}`}>
                  {normalizedStatus === "completed"
                    ? t("verifyStatusCompleted")
                    : normalizedStatus === "suspicious"
                      ? t("verifyStatusSuspicious")
                      : t("verifyStatusPending")}
                </span>
              </div>

              {actionMessage && (
                <div className="rounded-2xl border border-emerald-300/40 bg-emerald-500/15 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-100">
                  {actionMessage}
                </div>
              )}

              <dl className="grid gap-4 sm:grid-cols-2">
                <Info title={t("verifyWorkerName")} value={workerName} />
                <Info title={t("verifyClientName")} value={clientName} />
                <Info title={t("verifyCompletedWorkTitle")} value={workTitle} />
                <Info title={t("verifyJobTitle")} value={linkedJobTitle} />
                <Info title={t("verifyCity")} value={record.country || t("verifyNotProvided")} />
                <Info title={t("verifyAmountPaid")} value={record.amountRequested || t("verifyNotProvided")} />
                <Info title={t("verifyNotes")} value={record.notes || t("verifyNoNotes")} />
              </dl>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => void setStatus("completed")}
                  className="rounded-full bg-emerald-400 px-5 py-2 text-sm font-semibold text-[#042635] transition hover:bg-emerald-300"
                >
                  {t("verifyConfirmCompleted")}
                </button>
                <button
                  type="button"
                  onClick={() => void setStatus("suspicious")}
                  className="rounded-full bg-rose-400 px-5 py-2 text-sm font-semibold text-[#3d0915] transition hover:bg-rose-300"
                >
                  {t("verifyFlagSuspicious")}
                </button>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

function Info({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-cyan-900/60 dark:bg-slate-900">
      <dt className="text-xs uppercase tracking-wide text-cyan-300">{title}</dt>
      <dd className="mt-2 text-sm text-slate-900 dark:text-slate-100">{value}</dd>
    </div>
  );
}
