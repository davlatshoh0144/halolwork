"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { getCurrentUser, type AuthUser } from "@/lib/authRepository";
import { getWorkerProfilesByUser } from "@/lib/workersRepository";
import { getJobRequestsByUser, deleteJobRequestById } from "@/lib/jobsRepository";
import { getJobApplicationsByUser } from "@/lib/applicationsRepository";
import { getWorkPostsByUser, deleteWorkPostById } from "@/lib/postsRepository";
import { getVerificationsByUser } from "@/lib/verificationsRepository";
import {
  getCurrentSubscription,
  getMonthlyVerificationCount,
  type SubscriptionState,
} from "@/lib/subscription";
import { getTelegramUser, initTelegramApp, isTelegramMiniApp, type TelegramMiniAppUser } from "@/lib/telegram";
import { type WorkerProfile, type JobPostRecord, type JobApplicationRecord, type WorkPostRecord } from "@/lib/marketplaceMvp";
import { type VerificationRecord } from "@/lib/verificationMvp";

export default function DashboardPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [user, setUser] = useState<AuthUser | null>(null);
  const [workers, setWorkers] = useState<WorkerProfile[]>([]);
  const [jobRequests, setJobRequests] = useState<JobPostRecord[]>([]);
  const [jobApplications, setJobApplications] = useState<JobApplicationRecord[]>([]);
  const [workPosts, setWorkPosts] = useState<WorkPostRecord[]>([]);
  const [verifications, setVerifications] = useState<VerificationRecord[]>([]);
  const [subscription, setSubscription] = useState<SubscriptionState | null>(null);
  const [monthlyUsage, setMonthlyUsage] = useState(0);
  const [telegramUser, setTelegramUser] = useState<TelegramMiniAppUser | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      try {
        const currentUser = await getCurrentUser();
        if (!isMounted) return;

        setUser(currentUser);
        initTelegramApp();
        setTelegramUser(getTelegramUser());
        if (!currentUser) {
          setIsLoading(false);
          return;
        }

        const [
          workerData,
          requestData,
          applicationData,
          postData,
          verificationData,
          nextSubscription,
          usage,
        ] =
          await Promise.all([
            getWorkerProfilesByUser(currentUser.id),
            getJobRequestsByUser(currentUser.id),
            getJobApplicationsByUser(currentUser.id),
            getWorkPostsByUser(currentUser.id),
            getVerificationsByUser(currentUser.id),
            getCurrentSubscription(currentUser.id),
            getMonthlyVerificationCount(currentUser.id),
          ]);

        if (!isMounted) return;
        setWorkers(workerData);
        setJobRequests(requestData);
        setJobApplications(applicationData);
        setWorkPosts(postData);
        setVerifications(verificationData);
        setSubscription(nextSubscription);
        setMonthlyUsage(usage);
        setErrorMessage("");
      } catch (error) {
        if (!isMounted) return;
        setErrorMessage(error instanceof Error ? error.message : "Could not load dashboard data.");
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  async function handleDeleteJob(jobId: string) {
    await deleteJobRequestById(jobId);
    setJobRequests((prev) => prev.filter((job) => job.id !== jobId));
  }

  async function handleDeletePost(postId: string) {
    await deleteWorkPostById(postId);
    setWorkPosts((prev) => prev.filter((post) => post.id !== postId));
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 right-[-10rem] h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" />
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-8 sm:px-8">
        <Navbar />

        <section className="space-y-2">
          <h1 className="font-[var(--font-heading)] text-3xl font-semibold sm:text-4xl">Dashboard</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            Your created records across HalolWork.
          </p>
        </section>

        {isLoading && (
          <section className="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-cyan-900/50 dark:bg-slate-900/70 dark:text-slate-300">
            Loading dashboard...
          </section>
        )}

        {!isLoading && !user && (
          <section className="rounded-3xl border border-amber-400/40 bg-amber-300/10 p-6">
            <p className="text-sm text-amber-800 dark:text-amber-100">Please log in to continue</p>
            <Link
              href="/login"
              className="mt-4 inline-flex rounded-full border border-cyan-500/40 bg-cyan-100 px-4 py-2 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-200 dark:border-cyan-200/50 dark:bg-cyan-100/10 dark:text-cyan-100 dark:hover:bg-cyan-100/20"
            >
              Login
            </Link>
          </section>
        )}

        {!isLoading && user && (
          <section className="space-y-6">
            <p className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 dark:border-cyan-900/50 dark:bg-slate-900/70 dark:text-slate-200">
              Signed in as: {user.email}
            </p>
            {errorMessage && (
              <p className="rounded-2xl border border-rose-300/40 bg-rose-500/15 px-4 py-3 text-sm text-rose-700 dark:text-rose-100">
                {errorMessage}
              </p>
            )}

            <div className="grid gap-4 md:grid-cols-2">
              <article className="rounded-3xl border border-cyan-300/40 bg-cyan-50 p-5 md:col-span-2 dark:border-cyan-700/40 dark:bg-cyan-900/20">
                <h2 className="text-lg font-semibold text-cyan-900 dark:text-cyan-100">Telegram</h2>
                {telegramUser ? (
                  <div className="mt-2 space-y-1 text-sm text-cyan-800 dark:text-cyan-200">
                    <p>
                      Connected as{" "}
                      <span className="font-semibold">
                        {telegramUser.first_name ?? "Telegram user"}
                        {telegramUser.last_name ? ` ${telegramUser.last_name}` : ""}
                      </span>
                    </p>
                    <p>Username: {telegramUser.username ? `@${telegramUser.username}` : "Not set"}</p>
                    <p>Telegram ID: {telegramUser.id}</p>
                    <p>Environment: {isTelegramMiniApp() ? "Mini App" : "Web browser"}</p>
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-cyan-800 dark:text-cyan-200">
                    Telegram not connected for this session.
                  </p>
                )}
              </article>

              <article className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-cyan-900/50 dark:bg-slate-900/70">
                <h2 className="text-lg font-semibold">Worker Profile</h2>
                {workers.length === 0 ? (
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">No worker profile yet.</p>
                ) : (
                  <ul className="mt-2 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                    {workers.map((worker) => (
                      <li key={worker.id}>{worker.name} - {worker.skill} ({worker.city})</li>
                    ))}
                  </ul>
                )}
              </article>

              <article className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-cyan-900/50 dark:bg-slate-900/70">
                <h2 className="text-lg font-semibold">Job Requests</h2>
                {jobRequests.length === 0 ? (
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">No job requests yet.</p>
                ) : (
                  <ul className="mt-2 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                    {jobRequests.map((job) => (
                      <li key={job.id} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 px-3 py-2 dark:border-cyan-900/60">
                        <span>{job.jobTitle} - {job.city}</span>
                        <button
                          type="button"
                          onClick={() => void handleDeleteJob(job.id)}
                          className="rounded-full border border-rose-400/40 bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700 transition hover:bg-rose-200 dark:border-rose-300/40 dark:bg-rose-200/10 dark:text-rose-100"
                        >
                          Delete Job
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </article>

              <article className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-cyan-900/50 dark:bg-slate-900/70">
                <h2 className="text-lg font-semibold">Job Applications</h2>
                {jobApplications.length === 0 ? (
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">No job applications yet.</p>
                ) : (
                  <ul className="mt-2 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                    {jobApplications.map((application) => (
                      <li key={application.id}>
                        {application.workerName} - {application.proposedPrice}
                      </li>
                    ))}
                  </ul>
                )}
              </article>

              <article className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-cyan-900/50 dark:bg-slate-900/70">
                <h2 className="text-lg font-semibold">Work Posts</h2>
                {workPosts.length === 0 ? (
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">No work posts yet.</p>
                ) : (
                  <ul className="mt-2 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                    {workPosts.map((post) => (
                      <li key={post.id} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 px-3 py-2 dark:border-cyan-900/60">
                        <span>{post.workTitle} - {post.city}</span>
                        <button
                          type="button"
                          onClick={() => void handleDeletePost(post.id)}
                          className="rounded-full border border-rose-400/40 bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700 transition hover:bg-rose-200 dark:border-rose-300/40 dark:bg-rose-200/10 dark:text-rose-100"
                        >
                          Delete Post
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </article>

              <article className="rounded-3xl border border-cyan-300/40 bg-cyan-50 p-5 dark:border-cyan-700/40 dark:bg-cyan-900/20">
                <h2 className="text-lg font-semibold text-cyan-900 dark:text-cyan-100">Billing Summary</h2>
                <p className="mt-2 text-sm text-cyan-800 dark:text-cyan-200">
                  Plan: <span className="font-semibold">{subscription?.planId ?? "free"}</span>
                </p>
                <p className="mt-1 text-sm text-cyan-800 dark:text-cyan-200">
                  Status: <span className="font-semibold">{subscription?.status ?? "demo"}</span>
                </p>
                <p className="mt-1 text-sm text-cyan-800 dark:text-cyan-200">
                  QR usage this month:{" "}
                  <span className="font-semibold">
                    {monthlyUsage}
                    {subscription?.planId === "free" ? " / 3" : " / unlimited"}
                  </span>
                </p>
                <Link
                  href="/billing"
                  className="mt-4 inline-flex rounded-full border border-cyan-500/40 bg-white px-4 py-2 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-100 dark:border-cyan-300/40 dark:bg-cyan-900/30 dark:text-cyan-100 dark:hover:bg-cyan-900/50"
                >
                  Open Billing
                </Link>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href="https://t.me/halolworkbot"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex rounded-full border border-cyan-500/40 bg-white px-4 py-2 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-100 dark:border-cyan-300/40 dark:bg-cyan-900/30 dark:text-cyan-100 dark:hover:bg-cyan-900/50"
                  >
                    Open in Telegram
                  </a>
                  <span className="inline-flex rounded-full border border-emerald-500/30 bg-emerald-100 px-4 py-2 text-xs font-semibold text-emerald-700 dark:border-emerald-300/40 dark:bg-emerald-300/10 dark:text-emerald-100">
                    {telegramUser ? "Telegram connected" : "Telegram not connected"}
                  </span>
                </div>
              </article>

              <article className="rounded-3xl border border-slate-200 bg-white p-5 md:col-span-2 dark:border-cyan-900/50 dark:bg-slate-900/70">
                <h2 className="text-lg font-semibold">Verifications</h2>
                {verifications.length === 0 ? (
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">No verifications yet.</p>
                ) : (
                  <ul className="mt-2 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                    {verifications.map((verification) => (
                      <li key={verification.token}>
                        {verification.workTitle || verification.offerTitle || verification.token} - {verification.status}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
