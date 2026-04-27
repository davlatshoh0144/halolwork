"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { getCurrentUser, getAllKnownUsers, type AuthUser } from "@/lib/authRepository";
import { getRoleForUser } from "@/lib/roles";
import { getWorkerProfiles, deleteWorkerProfileById } from "@/lib/workersRepository";
import { getJobRequests, deleteJobRequestById } from "@/lib/jobsRepository";
import { getAllJobApplications } from "@/lib/applicationsRepository";
import { getWorkPosts, deleteWorkPostById } from "@/lib/postsRepository";
import {
  getAllVerifications,
  updateVerificationStatus,
} from "@/lib/verificationsRepository";
import {
  type WorkerProfile,
  type JobPostRecord,
  type JobApplicationRecord,
  type WorkPostRecord,
} from "@/lib/marketplaceMvp";
import { type VerificationRecord } from "@/lib/verificationMvp";

export default function AdminPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [user, setUser] = useState<AuthUser | null>(null);
  const [workers, setWorkers] = useState<WorkerProfile[]>([]);
  const [jobs, setJobs] = useState<JobPostRecord[]>([]);
  const [applications, setApplications] = useState<JobApplicationRecord[]>([]);
  const [posts, setPosts] = useState<WorkPostRecord[]>([]);
  const [verifications, setVerifications] = useState<VerificationRecord[]>([]);
  const [users, setUsers] = useState<AuthUser[]>([]);

  const isAdmin = getRoleForUser(user) === "admin";

  async function loadAdminData() {
    try {
      const currentUser = await getCurrentUser();
      setUser(currentUser);

      if (getRoleForUser(currentUser) !== "admin") {
        return;
      }

      const [workerRows, jobRows, applicationRows, postRows, verificationRows, knownUsers] =
        await Promise.all([
          getWorkerProfiles(),
          getJobRequests(),
          getAllJobApplications(),
          getWorkPosts(),
          getAllVerifications(),
          getAllKnownUsers(),
        ]);

      setWorkers(workerRows);
      setJobs(jobRows);
      setApplications(applicationRows);
      setPosts(postRows);
      setVerifications(verificationRows);
      setUsers(knownUsers);
      setErrorMessage("");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Failed to load admin data.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void loadAdminData();
  }, []);

  async function handleDeleteWorker(id: string) {
    await deleteWorkerProfileById(id);
    setWorkers((prev) => prev.filter((item) => item.id !== id));
  }

  async function handleDeleteJob(id: string) {
    await deleteJobRequestById(id);
    setJobs((prev) => prev.filter((item) => item.id !== id));
  }

  async function handleDeletePost(id: string) {
    await deleteWorkPostById(id);
    setPosts((prev) => prev.filter((item) => item.id !== id));
  }

  async function handleVerificationStatus(token: string, nextStatus: "suspicious" | "completed") {
    const updated = await updateVerificationStatus(token, nextStatus);
    if (!updated) return;
    setVerifications((prev) =>
      prev.map((item) => (item.token === token ? { ...item, status: updated.status } : item)),
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-8 sm:px-8">
        <Navbar />

        <section className="space-y-2">
          <h1 className="font-[var(--font-heading)] text-3xl font-semibold sm:text-4xl">Admin Panel</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">Marketplace moderation and controls.</p>
        </section>

        {isLoading && (
          <section className="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-cyan-900/50 dark:bg-slate-900/70 dark:text-slate-300">
            Loading admin panel...
          </section>
        )}

        {!isLoading && !isAdmin && (
          <section className="rounded-3xl border border-rose-300/40 bg-rose-50 p-6 text-sm text-rose-700 dark:border-rose-300/40 dark:bg-rose-900/10 dark:text-rose-100">
            Access denied
          </section>
        )}

        {!isLoading && isAdmin && (
          <section className="space-y-5">
            {errorMessage && (
              <p className="rounded-2xl border border-rose-300/40 bg-rose-500/15 px-4 py-3 text-sm text-rose-700 dark:text-rose-100">
                {errorMessage}
              </p>
            )}

            <article className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-cyan-900/50 dark:bg-slate-900/70">
              <h2 className="text-lg font-semibold">Users</h2>
              {users.length === 0 ? (
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">No users available in this mode.</p>
              ) : (
                <ul className="mt-2 space-y-1 text-sm text-slate-700 dark:text-slate-200">
                  {users.map((entry) => (
                    <li key={entry.id}>{entry.email}</li>
                  ))}
                </ul>
              )}
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-cyan-900/50 dark:bg-slate-900/70">
              <h2 className="text-lg font-semibold">Workers ({workers.length})</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {workers.map((worker) => (
                  <li key={worker.id} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 px-3 py-2 dark:border-cyan-900/60">
                    <span>{worker.name} - {worker.skill}</span>
                    <button
                      type="button"
                      onClick={() => void handleDeleteWorker(worker.id)}
                      className="rounded-full border border-rose-400/40 bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700 dark:border-rose-300/40 dark:bg-rose-200/10 dark:text-rose-100"
                    >
                      Delete worker
                    </button>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-cyan-900/50 dark:bg-slate-900/70">
              <h2 className="text-lg font-semibold">Job Requests ({jobs.length})</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {jobs.map((job) => (
                  <li key={job.id} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 px-3 py-2 dark:border-cyan-900/60">
                    <span>{job.jobTitle} - {job.city}</span>
                    <button
                      type="button"
                      onClick={() => void handleDeleteJob(job.id)}
                      className="rounded-full border border-rose-400/40 bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700 dark:border-rose-300/40 dark:bg-rose-200/10 dark:text-rose-100"
                    >
                      Delete job request
                    </button>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-cyan-900/50 dark:bg-slate-900/70">
              <h2 className="text-lg font-semibold">Applications ({applications.length})</h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                {applications.map((application) => (
                  <li key={application.id} className="rounded-2xl border border-slate-200 px-3 py-2 dark:border-cyan-900/60">
                    {application.workerName} - Job {application.jobId}
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-cyan-900/50 dark:bg-slate-900/70">
              <h2 className="text-lg font-semibold">Work Posts ({posts.length})</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {posts.map((post) => (
                  <li key={post.id} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 px-3 py-2 dark:border-cyan-900/60">
                    <span>{post.workTitle} - {post.workerName}</span>
                    <button
                      type="button"
                      onClick={() => void handleDeletePost(post.id)}
                      className="rounded-full border border-rose-400/40 bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700 dark:border-rose-300/40 dark:bg-rose-200/10 dark:text-rose-100"
                    >
                      Delete work post
                    </button>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-cyan-900/50 dark:bg-slate-900/70">
              <h2 className="text-lg font-semibold">Verifications ({verifications.length})</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {verifications.map((verification) => (
                  <li key={verification.token} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 px-3 py-2 dark:border-cyan-900/60">
                    <span>{verification.workTitle || verification.offerTitle || verification.token} - {verification.status}</span>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => void handleVerificationStatus(verification.token, "suspicious")}
                        className="rounded-full border border-amber-500/40 bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700 dark:border-amber-300/40 dark:bg-amber-200/10 dark:text-amber-100"
                      >
                        Mark suspicious
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleVerificationStatus(verification.token, "completed")}
                        className="rounded-full border border-emerald-500/40 bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-300/40 dark:bg-emerald-200/10 dark:text-emerald-100"
                      >
                        Mark completed
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          </section>
        )}
      </main>
    </div>
  );
}