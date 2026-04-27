"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import { getCurrentUser, type AuthUser } from "@/lib/authRepository";
import {
  getConversationById,
  getMessages,
  sendMessage,
  type ConversationRecord,
  type MessageRecord,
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

export default function ChatConversationPage() {
  const params = useParams<{ id: string }>();
  const conversationId = params?.id ?? "";

  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [conversation, setConversation] = useState<ConversationRecord | null>(null);
  const [messages, setMessages] = useState<MessageRecord[]>([]);
  const [messageText, setMessageText] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const title = useMemo(() => {
    if (!conversation || !user) return "Conversation";
    return `Conversation with ${getOtherParticipant(conversation, user.id)}`;
  }, [conversation, user]);

  useEffect(() => {
    let isMounted = true;

    async function loadConversation() {
      try {
        const currentUser = await getCurrentUser();
        if (!isMounted) return;
        setUser(currentUser);

        if (!currentUser || !conversationId) {
          return;
        }

        const [conversationData, messageData] = await Promise.all([
          getConversationById(conversationId),
          getMessages(conversationId),
        ]);
        if (!isMounted) return;

        setConversation(conversationData);
        setMessages(messageData);
      } catch (error) {
        if (!isMounted) return;
        setErrorMessage(
          error instanceof Error ? error.message : "Could not load conversation.",
        );
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadConversation();

    return () => {
      isMounted = false;
    };
  }, [conversationId]);

  async function handleSendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    if (!user || !conversationId || !messageText.trim()) return;

    try {
      const sent = await sendMessage(conversationId, user.id, messageText);
      setMessages((prev) => [...prev, sent]);
      setMessageText("");
      setConversation((prev) =>
        prev
          ? {
              ...prev,
              updatedAt: sent.createdAt,
            }
          : prev,
      );
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Could not send message.");
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-8 sm:px-8">
        <Navbar />

        <section className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <h1 className="font-[var(--font-heading)] text-3xl font-semibold sm:text-4xl">{title}</h1>
            {conversation?.relatedJobId && (
              <p className="text-xs text-cyan-700 dark:text-cyan-200">Related job: {conversation.relatedJobId}</p>
            )}
          </div>
          <Link
            href="/chat"
            className="rounded-full border border-cyan-500/40 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-100 dark:border-cyan-300/40 dark:bg-white/5 dark:text-cyan-100 dark:hover:bg-cyan-400/10"
          >
            Back to Chat
          </Link>
        </section>

        {isLoading && (
          <section className="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-cyan-900/50 dark:bg-slate-900/70 dark:text-slate-300">
            Loading conversation...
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

        {!isLoading && user && !conversation && (
          <section className="rounded-3xl border border-rose-300/40 bg-rose-50 p-6 text-sm text-rose-700 dark:border-rose-300/40 dark:bg-rose-900/10 dark:text-rose-100">
            Conversation not found.
          </section>
        )}

        {!isLoading && user && conversation && (
          <section className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-cyan-900/50 dark:bg-slate-900/70">
            <div className="space-y-3">
              {messages.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-600 dark:border-cyan-900/60 dark:bg-slate-900 dark:text-slate-300">
                  <p className="font-semibold text-slate-800 dark:text-slate-100">No messages yet.</p>
                  <p className="mt-1">Start the conversation below.</p>
                </div>
              ) : (
                messages.map((message) => {
                  const isMine = message.senderId === user.id;
                  return (
                    <div
                      key={message.id}
                      className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${
                        isMine
                          ? "ml-auto bg-cyan-100 text-cyan-900 dark:bg-cyan-500/20 dark:text-cyan-100"
                          : "mr-auto bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100"
                      }`}
                    >
                      <p>{message.text}</p>
                      <p
                        className={`mt-1 text-[11px] ${
                          isMine
                            ? "text-cyan-700/80 dark:text-cyan-200/80"
                            : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        {formatTimestamp(message.createdAt)}
                      </p>
                    </div>
                  );
                })
              )}
            </div>

            <form onSubmit={handleSendMessage} className="mt-5 flex gap-2">
              <input
                value={messageText}
                onChange={(event) => setMessageText(event.target.value)}
                placeholder="Write a message"
                className="flex-1 rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 outline-none transition focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/30 dark:border-cyan-900/60 dark:bg-slate-900 dark:text-slate-100"
              />
              <button
                type="submit"
                className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-[#042635] transition hover:bg-cyan-300"
              >
                Send
              </button>
            </form>

            {errorMessage && (
              <p className="mt-3 rounded-2xl border border-rose-300/40 bg-rose-500/15 px-4 py-3 text-sm text-rose-700 dark:text-rose-100">
                {errorMessage}
              </p>
            )}
          </section>
        )}
      </main>
    </div>
  );
}