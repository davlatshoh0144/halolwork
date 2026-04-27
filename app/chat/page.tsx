"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { getCurrentUser, type AuthUser } from "@/lib/authRepository";
import {
  getConversationsForUser,
  type ConversationRecord,
} from "@/lib/chatRepository";

function getOtherParticipant(conversation: ConversationRecord, userId: string) {
  return conversation.participantA === userId
    ? conversation.participantB
    : conversation.participantA;
}

function formatTimestamp(value: string) {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function ChatPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [conversations, setConversations] = useState<ConversationRecord[]>([]);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadConversations() {
      try {
        const currentUser = await getCurrentUser();
        if (!isMounted) return;

        setUser(currentUser);
        if (!currentUser) return;

        const loadedConversations = await getConversationsForUser(currentUser.id);
        if (!isMounted) return;

        setConversations(loadedConversations);
        setErrorMessage("");
      } catch (error) {
        if (!isMounted) return;
        setErrorMessage(error instanceof Error ? error.message : "Could not load chat.");
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadConversations();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-8 sm:px-8">
        <Navbar />

        <section className="space-y-2">
          <h1 className="font-[var(--font-heading)] text-3xl font-semibold sm:text-4xl">Chat</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">Your conversations with workers and clients.</p>
        </section>

        {isLoading && (
          <section className="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-cyan-900/50 dark:bg-slate-900/70 dark:text-slate-300">
            Loading chat...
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
          <section className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-cyan-900/50 dark:bg-slate-900/70">
            {errorMessage && (
              <p className="rounded-2xl border border-rose-300/40 bg-rose-500/15 px-4 py-3 text-sm text-rose-700 dark:text-rose-100">
                {errorMessage}
              </p>
            )}

            {conversations.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-600 dark:border-cyan-900/60 dark:bg-slate-900 dark:text-slate-300">
                <p className="font-semibold text-slate-800 dark:text-slate-100">No conversations yet.</p>
                <p className="mt-2">Open a worker or job page and tap Message to start chatting.</p>
              </div>
            ) : (
              <ul className="space-y-3">
                {conversations.map((conversation) => (
                  <li key={conversation.id}>
                    <Link
                      href={`/chat/${conversation.id}`}
                      className="block rounded-2xl border border-slate-200 bg-white px-4 py-3 transition hover:border-cyan-400/40 dark:border-cyan-900/60 dark:bg-slate-900"
                    >
                      <p className="font-semibold text-slate-900 dark:text-slate-100">
                        {getOtherParticipant(conversation, user.id)}
                      </p>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        Updated {formatTimestamp(conversation.updatedAt)}
                      </p>
                      {conversation.relatedJobId && (
                        <p className="mt-1 text-xs text-cyan-700 dark:text-cyan-200">
                          Related job: {conversation.relatedJobId}
                        </p>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}
      </main>
    </div>
  );
}