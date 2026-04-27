"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import {
  getPostById,
  getWorkerById,
  type WorkPostRecord,
} from "@/lib/marketplaceMvp";
import { getWorkPostById } from "@/lib/postsRepository";
import { deleteWorkPostById } from "@/lib/postsRepository";
import { getCurrentUser, type AuthUser } from "@/lib/authRepository";
import { createConversation } from "@/lib/chatRepository";
import {
  FEED_REACTIONS,
  getReactionCounts,
  incrementReaction,
  type FeedReactionCounts,
  type FeedReactionId,
} from "@/lib/reactionsRepository";

function extractTelegramUsername(value?: string) {
  if (!value) return null;
  const match = value.match(/(?:^|[\s,;])@([a-zA-Z0-9_]{5,})/) ??
    value.match(/t\.me\/([a-zA-Z0-9_]{5,})/i);
  return match ? match[1] : null;
}

export default function FeedPostDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params?.id ?? "";
  const [localPost, setLocalPost] = useState<WorkPostRecord | null>(null);
  const [isLoading, setIsLoading] = useState(Boolean(id));
  const [copied, setCopied] = useState(false);
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [reactionCounts, setReactionCounts] = useState<FeedReactionCounts>(getReactionCounts(id));

  useEffect(() => {
    let isCancelled = false;

    async function loadCurrentUser() {
      const user = await getCurrentUser();
      if (!isCancelled) {
        setCurrentUser(user);
      }
    }

    void loadCurrentUser();

    return () => {
      isCancelled = true;
    };
  }, []);

  useEffect(() => {
    setReactionCounts(getReactionCounts(id));
  }, [id]);

  useEffect(() => {
    let isCancelled = false;

    async function loadPost() {
      if (!id) {
        setIsLoading(false);
        return;
      }

      try {
        const loadedPost = await getWorkPostById(id);
        if (!isCancelled) {
          setLocalPost(loadedPost);
        }
      } catch {
        if (!isCancelled) {
          setLocalPost(null);
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadPost();

    return () => {
      isCancelled = true;
    };
  }, [id]);

  const mockPost = localPost ? null : getPostById(id);

  if (!localPost && !mockPost && isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-8 text-slate-950 dark:bg-slate-950 dark:text-white sm:px-8">
        <main className="mx-auto flex w-full max-w-6xl flex-col gap-8">
          <Navbar />
          <section className="max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 dark:border-cyan-900/50 dark:bg-slate-900/70">
            <h1 className="font-[var(--font-heading)] text-3xl font-semibold">
              Loading post details...
            </h1>
          </section>
        </main>
      </div>
    );
  }

  if (!localPost && !mockPost) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-8 text-slate-950 dark:bg-slate-950 dark:text-white sm:px-8">
        <main className="mx-auto flex w-full max-w-6xl flex-col gap-8">
          <Navbar />
          <section className="max-w-3xl rounded-3xl border border-rose-300/40 bg-white p-6 dark:bg-slate-900/70">
            <h1 className="font-[var(--font-heading)] text-3xl font-semibold">Post not found</h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">The post you opened does not exist.</p>
            <Link
              href="/feed"
              className="mt-4 inline-flex rounded-full border border-cyan-500/40 bg-cyan-50 px-4 py-2 text-sm text-cyan-800 hover:bg-cyan-100 dark:border-cyan-300/40 dark:bg-white/5 dark:text-cyan-100 dark:hover:bg-cyan-400/10"
            >
              Back to Feed
            </Link>
          </section>
        </main>
      </div>
    );
  }

  const worker = mockPost ? getWorkerById(mockPost.workerId) : null;
  const contact = localPost?.contactInfo ?? "";
  const telegramUsername = extractTelegramUsername(contact);

  async function handleCopyContact() {
    if (!contact || typeof navigator === "undefined" || !navigator.clipboard) return;
    await navigator.clipboard.writeText(contact);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  async function handleDeletePost() {
    if (!localPost) return;
    await deleteWorkPostById(localPost.id);
    window.location.href = "/feed";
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

  function handleReact(reactionId: FeedReactionId) {
    const nextCounts = incrementReaction(id, reactionId);
    setReactionCounts(nextCounts);
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 right-[-10rem] h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" />
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-8 sm:px-8">
        <Navbar />

        <section className="max-w-4xl rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_80px_-30px_rgba(34,211,238,0.35)] dark:border-cyan-900/50 dark:bg-slate-900/70 dark:shadow-[0_20px_80px_-30px_rgba(34,211,238,0.45)]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="font-[var(--font-heading)] text-3xl font-semibold sm:text-4xl">
                {localPost ? localPost.workTitle : mockPost?.imageLabel}
              </h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {localPost ? localPost.skill : mockPost?.skill} /{" "}
                {localPost ? localPost.city : mockPost?.city}
              </p>
            </div>
            <span className="rounded-full border border-cyan-500/30 bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-700 dark:border-cyan-300/30 dark:bg-cyan-400/10 dark:text-cyan-200">
              Trust {localPost ? "New" : mockPost?.trustScore}
            </span>
          </div>

          <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 text-center dark:border-cyan-900/60 dark:bg-slate-900">
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">Work Preview</p>
            <div className="mx-auto mt-4 h-64 w-full overflow-hidden rounded-2xl border border-dashed border-cyan-200/25 bg-gradient-to-br from-cyan-500/10 to-teal-500/10">
              {localPost?.imageUrl ? (
                <img
                  src={localPost.imageUrl}
                  alt={localPost.workTitle}
                  className="h-full w-full object-cover"
                />
              ) : null}
            </div>
            {localPost?.imageUrl && (
              <a
                href={localPost.imageUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block text-xs text-cyan-700 underline underline-offset-4 dark:text-cyan-200"
              >
                Open image URL
              </a>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            {localPost ? localPost.description : mockPost?.description}
          </p>

          <div className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-cyan-900/60 dark:bg-slate-900">
              <p className="text-xs text-slate-500 dark:text-slate-400">Worker</p>
              {localPost ? (
                <p className="mt-1 font-semibold text-slate-900 dark:text-slate-200">{localPost.workerName}</p>
              ) : worker ? (
                <Link
                  href={`/workers/${worker.id}`}
                  className="mt-1 inline-block font-semibold text-cyan-700 hover:text-cyan-600 dark:text-cyan-200 dark:hover:text-cyan-100"
                >
                  {worker.name}
                </Link>
              ) : (
                <p className="mt-1 font-semibold text-slate-900 dark:text-slate-200">{mockPost?.workerName}</p>
              )}
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-cyan-900/60 dark:bg-slate-900">
              <p className="text-xs text-slate-500 dark:text-slate-400">Details</p>
              {localPost ? (
                <>
                  <p className="mt-1 font-semibold text-emerald-600 dark:text-emerald-300">Price: {localPost.price}</p>
                  <p className="text-slate-600 dark:text-slate-300">Contact: {localPost.contactInfo}</p>
                </>
              ) : (
                <p className="mt-1 font-semibold text-slate-900 dark:text-slate-100">
                  Verified jobs: {mockPost?.verifiedJobs}
                </p>
              )}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-[#042635] hover:bg-cyan-300"
            >
              Contact Worker
            </button>
            {localPost?.userId && (
              <button
                type="button"
                onClick={() => void handleOpenConversation(localPost.userId!)}
                className="rounded-full border border-cyan-500/40 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-800 hover:bg-cyan-100 dark:border-cyan-300/40 dark:bg-white/5 dark:text-cyan-100 dark:hover:bg-cyan-400/10"
              >
                Message
              </button>
            )}
            {contact && (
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
              Verify Work
            </Link>
            {localPost?.userId && currentUser?.id === localPost.userId && (
              <button
                type="button"
                onClick={() => void handleDeletePost()}
                className="rounded-full border border-rose-400/40 bg-rose-100 px-4 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-200 dark:border-rose-300/40 dark:bg-rose-200/10 dark:text-rose-100"
              >
                Delete Post
              </button>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {FEED_REACTIONS.map((reaction) => (
              <button
                key={`${id}-${reaction.id}`}
                type="button"
                onClick={() => handleReact(reaction.id)}
                className="rounded-full border border-slate-300/70 bg-white px-3 py-1 text-sm font-semibold text-slate-700 transition hover:border-cyan-500/40 hover:text-cyan-700 dark:border-white/20 dark:bg-white/5 dark:text-slate-100 dark:hover:border-cyan-300/40 dark:hover:text-cyan-100"
              >
                {reaction.emoji} {reactionCounts[reaction.id]}
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
