"use client";

import Link from "next/link";
import { MouseEvent, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { sampleFeedPosts, type WorkPostRecord } from "@/lib/marketplaceMvp";
import { getWorkPosts } from "@/lib/postsRepository";
import { useLanguage } from "@/components/LanguageProvider";
import {
  FEED_REACTIONS,
  getReactionCounts,
  incrementReaction,
  type FeedReactionCounts,
  type FeedReactionId,
} from "@/lib/reactionsRepository";

type FeedCardItem = {
  id: string;
  workerName: string;
  skill: string;
  city: string;
  description: string;
  imageLabel: string;
  trustScoreLabel: string;
  verifiedJobsLabel: string;
  price?: string;
  imageUrl?: string;
  contactInfo?: string;
  isLocal: boolean;
  createdAt?: string;
};

function extractTelegramUsername(value?: string) {
  if (!value) return null;
  const match = value.match(/(?:^|[\s,;])@([a-zA-Z0-9_]{5,})/) ??
    value.match(/t\.me\/([a-zA-Z0-9_]{5,})/i);
  return match ? match[1] : null;
}

export default function FeedPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const [storedPosts, setStoredPosts] = useState<WorkPostRecord[]>([]);
  const [loadError, setLoadError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [reactionByPost, setReactionByPost] = useState<Record<string, FeedReactionCounts>>({});

  useEffect(() => {
    let isCancelled = false;

    async function loadPosts() {
      try {
        const posts = await getWorkPosts();
        if (!isCancelled) {
          setStoredPosts(posts);
          setLoadError("");
          setIsLoading(false);
        }
      } catch {
        if (!isCancelled) {
          setStoredPosts([]);
          setLoadError(t("feedLoadError"));
          setIsLoading(false);
        }
      }
    }

    void loadPosts();

    return () => {
      isCancelled = true;
    };
  }, [t]);

  const feedItems = useMemo<FeedCardItem[]>(() => {
    const localCards = storedPosts.map((post) => ({
      id: post.id,
      workerName: post.workerName,
      skill: post.skill,
      city: post.city,
      description: post.description,
      imageLabel: post.workTitle,
      trustScoreLabel: t("feedNew"),
      verifiedJobsLabel: t("feedNewProfile"),
      price: post.price,
      imageUrl: post.imageUrl,
      contactInfo: post.contactInfo,
      isLocal: true,
      createdAt: post.createdAt,
    }));

    const mockCards = sampleFeedPosts.map((post) => ({
      id: post.id,
      workerName: post.workerName,
      skill: post.skill,
      city: post.city,
      description: post.description,
      imageLabel: post.imageLabel,
      trustScoreLabel: String(post.trustScore),
      verifiedJobsLabel: String(post.verifiedJobs),
      isLocal: false,
      createdAt: "",
    }));

    const merged = [...localCards, ...mockCards];
    return merged.sort((a, b) => {
      const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return bTime - aTime;
    });
  }, [storedPosts, t]);

  useEffect(() => {
    const initialMap: Record<string, FeedReactionCounts> = {};
    feedItems.forEach((item) => {
      initialMap[item.id] = getReactionCounts(item.id);
    });
    setReactionByPost(initialMap);
  }, [feedItems]);

  async function handleCopyContact(post: FeedCardItem, event: MouseEvent) {
    event.stopPropagation();
    if (!post.contactInfo || typeof navigator === "undefined" || !navigator.clipboard) return;
    await navigator.clipboard.writeText(post.contactInfo);
    setCopiedId(post.id);
    setTimeout(() => setCopiedId(null), 1400);
  }

  function handleReact(postId: string, reactionId: FeedReactionId, event: MouseEvent) {
    event.stopPropagation();
    const next = incrementReaction(postId, reactionId);
    setReactionByPost((prev) => ({ ...prev, [postId]: next }));
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 right-[-10rem] h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="absolute -left-20 top-1/2 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-8 sm:px-8">
        <Navbar />

        <section className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <h1 className="font-[var(--font-heading)] text-3xl font-semibold sm:text-4xl">
              {t("feedTitle")}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 sm:text-base">
              {t("feedSubtitle")}
            </p>
          </div>

          <Link
            href="/feed/create"
            className="rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-[#053020] transition hover:bg-emerald-300"
          >
            {t("feedCreatePost")}
          </Link>
        </section>

        {loadError && (
          <p className="rounded-2xl border border-rose-300/40 bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-100">
            {loadError}
          </p>
        )}

        {isLoading ? (
          <section className="space-y-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={`feed-skeleton-${index}`}
                className="h-52 animate-pulse rounded-3xl border border-slate-200 bg-white/70 dark:border-cyan-900/50 dark:bg-slate-900/40"
              />
            ))}
          </section>
        ) : feedItems.length === 0 ? (
          <section className="rounded-3xl border border-dashed border-slate-300 bg-white p-7 text-center dark:border-cyan-900/60 dark:bg-slate-900/70">
            <p className="font-semibold text-slate-800 dark:text-slate-100">No posts yet</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Be the first to publish a completed work post and build marketplace trust.
            </p>
            <Link
              href="/feed/create"
              className="mt-4 inline-flex rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-[#053020] transition hover:bg-emerald-300"
            >
              {t("feedCreatePost")}
            </Link>
          </section>
        ) : (
          <section className="space-y-5">
          {feedItems.map((post) => (
            <article
              key={post.id}
              role="button"
              tabIndex={0}
              onClick={() => router.push(`/feed/${post.id}`)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  router.push(`/feed/${post.id}`);
                }
              }}
              className="group cursor-pointer rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_20px_80px_-30px_rgba(34,211,238,0.35)] transition hover:-translate-y-0.5 hover:border-cyan-400/50 hover:shadow-[0_24px_90px_-35px_rgba(34,211,238,0.55)] dark:border-cyan-900/50 dark:bg-slate-900/70 dark:shadow-[0_20px_80px_-30px_rgba(34,211,238,0.45)] dark:hover:border-cyan-300/45"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-[var(--font-heading)] text-xl font-semibold">
                    {post.workerName}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {post.skill} / {post.city}
                  </p>
                </div>
                <div className="rounded-full border border-cyan-500/30 bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-700 dark:border-cyan-300/30 dark:bg-cyan-400/10 dark:text-cyan-200">
                  {t("feedTrustPrefix")} {post.trustScoreLabel}
                </div>
              </div>

              <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 dark:border-cyan-900/60 dark:bg-slate-900">
                <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">{t("feedWorkPreview")}</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{post.imageLabel}</p>
                <div className="mx-auto mt-4 h-44 w-full overflow-hidden rounded-2xl border border-dashed border-cyan-200/25 bg-gradient-to-br from-cyan-500/10 to-teal-500/10">
                  {post.imageUrl ? (
                    <img
                      src={post.imageUrl}
                      alt={post.imageLabel}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                    />
                  ) : null}
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200">{post.description}</p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
                <div className="space-y-1">
                  <p className="text-slate-600 dark:text-slate-300">{t("feedVerifiedJobs")}: {post.verifiedJobsLabel}</p>
                  {post.price && <p className="text-emerald-600 dark:text-emerald-300">{t("feedPrice")}: {post.price}</p>}
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {FEED_REACTIONS.map((reaction) => (
                      <button
                        key={`${post.id}-${reaction.id}`}
                        type="button"
                        onClick={(event) => handleReact(post.id, reaction.id, event)}
                        className="rounded-full border border-slate-300/70 bg-white px-2 py-1 text-xs font-semibold text-slate-700 transition hover:border-cyan-500/40 hover:text-cyan-700 dark:border-white/20 dark:bg-white/5 dark:text-slate-100 dark:hover:border-cyan-300/40 dark:hover:text-cyan-100"
                      >
                        {reaction.emoji} {reactionByPost[post.id]?.[reaction.id] ?? 0}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={(event) => void handleCopyContact(post, event)}
                    className="rounded-full bg-cyan-400 px-4 py-2 font-semibold text-[#042635] transition hover:bg-cyan-300"
                  >
                    {copiedId === post.id ? "Copied" : "Copy contact"}
                  </button>
                  {extractTelegramUsername(post.contactInfo) && (
                    <a
                      href={`https://t.me/${extractTelegramUsername(post.contactInfo)}`}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(event) => event.stopPropagation()}
                      className="rounded-full border border-emerald-400/50 bg-emerald-100 px-4 py-2 font-semibold text-emerald-800 transition hover:bg-emerald-200 dark:border-emerald-300/40 dark:bg-emerald-300/10 dark:text-emerald-100 dark:hover:bg-emerald-300/20"
                    >
                      Open Telegram
                    </a>
                  )}
                  <Link
                    href="/create-verification"
                    onClick={(event) => event.stopPropagation()}
                    className="rounded-full border border-cyan-500/40 bg-cyan-50 px-4 py-2 font-semibold text-cyan-800 transition hover:bg-cyan-100 dark:border-cyan-300/40 dark:bg-white/5 dark:text-cyan-100 dark:hover:bg-cyan-400/10"
                  >
                    {t("feedVerifyWork")}
                  </Link>
                  <Link
                    href={`/feed/${post.id}`}
                    onClick={(event) => event.stopPropagation()}
                    className="rounded-full border border-slate-300/70 bg-white px-4 py-2 font-semibold text-slate-700 transition hover:border-cyan-500/40 hover:text-cyan-700 dark:border-white/20 dark:bg-white/5 dark:text-slate-100 dark:hover:border-cyan-300/40 dark:hover:text-cyan-100"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </article>
          ))}
          </section>
        )}
      </main>
    </div>
  );
}
