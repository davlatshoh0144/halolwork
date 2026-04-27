"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import {
  getPostsByWorkerId,
  getWorkerById as getMockWorkerById,
  type WorkerProfile,
  type WorkPostRecord,
} from "@/lib/marketplaceMvp";
import { getWorkerById } from "@/lib/workersRepository";
import { getWorkPostsByWorker } from "@/lib/postsRepository";
import { getCurrentUser } from "@/lib/authRepository";
import { createConversation } from "@/lib/chatRepository";

function extractTelegramUsername(value: string) {
  if (!value) return null;
  const match = value.match(/(?:^|[\s,;])@([a-zA-Z0-9_]{5,})/) ??
    value.match(/t\.me\/([a-zA-Z0-9_]{5,})/i);
  return match ? match[1] : null;
}

export default function WorkerProfilePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const workerId = params?.id ?? "";
  const mockWorker = getMockWorkerById(workerId);
  const [storedWorker, setStoredWorker] = useState<WorkerProfile | null>(null);
  const [localPosts, setLocalPosts] = useState<WorkPostRecord[]>([]);
  const [isLoading, setIsLoading] = useState(!mockWorker && Boolean(workerId));

  useEffect(() => {
    let isCancelled = false;

    async function loadWorker() {
      if (!workerId || mockWorker) {
        setIsLoading(false);
        return;
      }

      try {
        const worker = await getWorkerById(workerId);
        if (!isCancelled) {
          setStoredWorker(worker);
        }
      } catch {
        if (!isCancelled) {
          setStoredWorker(null);
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadWorker();

    return () => {
      isCancelled = true;
    };
  }, [mockWorker, workerId]);

  const worker = mockWorker ?? storedWorker;
  const mockPosts = worker ? getPostsByWorkerId(worker.id) : [];
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let isCancelled = false;

    async function loadWorkerPosts() {
      if (!worker) {
        if (!isCancelled) {
          setLocalPosts([]);
        }
        return;
      }

      try {
        const posts = await getWorkPostsByWorker(worker.id, worker.name);
        if (!isCancelled) {
          setLocalPosts(posts);
        }
      } catch {
        if (!isCancelled) {
          setLocalPosts([]);
        }
      }
    }

    void loadWorkerPosts();

    return () => {
      isCancelled = true;
    };
  }, [worker]);

  const portfolioCount = localPosts.length + mockPosts.length;
  const primaryContact = localPosts[0]?.contactInfo ?? "";
  const telegramUsername = extractTelegramUsername(primaryContact);

  async function handleCopyContact() {
    if (!primaryContact || typeof navigator === "undefined" || !navigator.clipboard) return;
    await navigator.clipboard.writeText(primaryContact);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  async function handleOpenConversation(targetUserId: string) {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      router.push("/login");
      return;
    }

    const conversation = await createConversation(currentUser.id, targetUserId);
    router.push(`/chat/${conversation.id}`);
  }

  if (!worker && isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-8 text-slate-950 dark:bg-slate-950 dark:text-white sm:px-8">
        <main className="mx-auto flex w-full max-w-6xl flex-col gap-8">
          <Navbar />
          <section className="max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 dark:border-cyan-900/50 dark:bg-slate-900/70">
            <h1 className="font-[var(--font-heading)] text-3xl font-semibold">
              Loading worker profile...
            </h1>
          </section>
        </main>
      </div>
    );
  }

  if (!worker) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-8 text-slate-950 dark:bg-slate-950 dark:text-white sm:px-8">
        <main className="mx-auto flex w-full max-w-6xl flex-col gap-8">
          <Navbar />
          <section className="max-w-3xl rounded-3xl border border-rose-300/40 bg-white p-6 dark:bg-slate-900/70">
            <h1 className="font-[var(--font-heading)] text-3xl font-semibold">Worker not found</h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">The profile you opened does not exist.</p>
            <Link
              href="/workers"
              className="mt-4 inline-flex rounded-full border border-cyan-500/40 bg-cyan-50 px-4 py-2 text-sm text-cyan-800 hover:bg-cyan-100 dark:border-cyan-300/40 dark:bg-white/5 dark:text-cyan-100 dark:hover:bg-cyan-400/10"
            >
              Back to Workers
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
        <div className="absolute -left-16 top-1/2 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-8 sm:px-8">
        <Navbar />

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_80px_-30px_rgba(34,211,238,0.35)] dark:border-cyan-900/50 dark:bg-slate-900/70 dark:shadow-[0_20px_80px_-30px_rgba(34,211,238,0.45)]">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div>
              <h1 className="font-[var(--font-heading)] text-4xl font-semibold tracking-tight sm:text-5xl">
                {worker.name}
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-cyan-500/30 bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-700 dark:border-cyan-300/30 dark:bg-cyan-400/10 dark:text-cyan-200">
                  {worker.skill}
                </span>
                <span className="rounded-full border border-slate-300/70 bg-white px-3 py-1 text-xs font-semibold text-slate-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-300">
                  {worker.city}
                </span>
              </div>
            </div>
            <div className="rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-cyan-100 to-teal-100 px-4 py-3 text-right dark:border-cyan-300/25 dark:from-cyan-500/15 dark:to-teal-500/15">
              <p className="text-[11px] uppercase tracking-[0.18em] text-cyan-700 dark:text-cyan-200">Trust Score</p>
              <p className="mt-1 font-[var(--font-heading)] text-3xl font-semibold text-cyan-900 dark:text-cyan-100">
                {worker.trustScore}
              </p>
            </div>
          </div>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">{worker.bio}</p>

          <div className="mt-6 grid gap-3 text-sm sm:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-cyan-900/60 dark:bg-slate-900">
              <p className="text-xs text-slate-500 dark:text-slate-400">Verified jobs</p>
              <p className="mt-1 font-semibold text-slate-900 dark:text-slate-100">{worker.verifiedJobs}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-cyan-900/60 dark:bg-slate-900">
              <p className="text-xs text-slate-500 dark:text-slate-400">Posts count</p>
              <p className="mt-1 font-semibold text-slate-900 dark:text-slate-100">{portfolioCount}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-cyan-900/60 dark:bg-slate-900">
              <p className="text-xs text-slate-500 dark:text-slate-400">Hourly price</p>
              <p className="mt-1 font-semibold text-slate-900 dark:text-slate-100">{worker.hourlyPrice}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-cyan-900/60 dark:bg-slate-900">
              <p className="text-xs text-slate-500 dark:text-slate-400">Day price</p>
              <p className="mt-1 font-semibold text-slate-900 dark:text-slate-100">{worker.dayPrice}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-[#042635] hover:bg-cyan-300"
            >
              Contact Worker
            </button>
            {worker.userId && (
              <button
                type="button"
                onClick={() => void handleOpenConversation(worker.userId!)}
                className="rounded-full border border-cyan-500/40 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-800 hover:bg-cyan-100 dark:border-cyan-300/40 dark:bg-white/5 dark:text-cyan-100 dark:hover:bg-cyan-400/10"
              >
                Message
              </button>
            )}
            {primaryContact && (
              <button
                type="button"
                onClick={() => void handleCopyContact()}
                className="rounded-full border border-cyan-500/40 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-800 hover:bg-cyan-100 dark:border-cyan-300/40 dark:bg-white/5 dark:text-cyan-100 dark:hover:bg-cyan-400/10"
              >
                {copied ? "Copied" : "Copy contact"}
              </button>
            )}
            {telegramUsername && (
              <a
                href={`https://t.me/${telegramUsername}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-emerald-400/50 bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-800 hover:bg-emerald-200 dark:border-emerald-300/40 dark:bg-emerald-300/10 dark:text-emerald-100 dark:hover:bg-emerald-300/20"
              >
                Open Telegram
              </a>
            )}
            <Link
              href="/create-verification"
              className="rounded-full border border-cyan-500/40 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-800 hover:bg-cyan-100 dark:border-cyan-300/40 dark:bg-white/5 dark:text-cyan-100 dark:hover:bg-cyan-400/10"
            >
              Create Verification
            </Link>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-[var(--font-heading)] text-2xl font-semibold">Portfolio Posts</h2>
          {mockPosts.length === 0 && localPosts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-600 dark:border-cyan-900/60 dark:bg-slate-900 dark:text-slate-300">
              No posts yet for this worker. Encourage them to publish a portfolio post to build trust.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {localPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/feed/${post.id}`}
                  className="group block rounded-3xl border border-emerald-300/30 bg-white p-5 transition hover:-translate-y-0.5 hover:border-emerald-400/60 hover:shadow-[0_20px_60px_-35px_rgba(16,185,129,0.55)] dark:border-emerald-300/20 dark:bg-slate-900/70 dark:hover:border-emerald-300/45"
                >
                  <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-200">{post.workTitle}</p>
                  <div className="mt-3 h-36 overflow-hidden rounded-2xl border border-emerald-200/40 bg-emerald-50/40 dark:border-emerald-300/20 dark:bg-emerald-500/5">
                    {post.imageUrl ? (
                      <img
                        src={post.imageUrl}
                        alt={post.workTitle}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs text-emerald-700/75 dark:text-emerald-200/75">
                        Portfolio image preview
                      </div>
                    )}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">{post.description}</p>
                </Link>
              ))}
              {mockPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/feed/${post.id}`}
                  className="group block rounded-3xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-cyan-400/60 hover:shadow-[0_20px_60px_-35px_rgba(34,211,238,0.55)] dark:border-cyan-900/50 dark:bg-slate-900/70 dark:hover:border-cyan-300/45"
                >
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-100">{post.imageLabel}</p>
                  <div className="mt-3 flex h-36 items-center justify-center rounded-2xl border border-cyan-200/30 bg-gradient-to-br from-cyan-500/10 to-teal-500/10 text-xs text-cyan-800 dark:border-cyan-300/20 dark:text-cyan-100">
                    Work preview
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">{post.description}</p>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
