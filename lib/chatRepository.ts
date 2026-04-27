import { USE_SUPABASE } from "@/lib/storageMode";
import { getSupabaseClient } from "@/lib/supabaseClient";

export type ConversationRecord = {
  id: string;
  participantA: string;
  participantB: string;
  relatedJobId?: string;
  createdAt: string;
  updatedAt: string;
};

export type MessageRecord = {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  createdAt: string;
};

const CONVERSATIONS_STORAGE_KEY = "halolwork_conversations";
const MESSAGES_STORAGE_KEY = "halolwork_messages";

function createId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function readLocalConversations(): ConversationRecord[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(CONVERSATIONS_STORAGE_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw) as ConversationRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalConversations(records: ConversationRecord[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(CONVERSATIONS_STORAGE_KEY, JSON.stringify(records));
}

function readLocalMessages(): MessageRecord[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(MESSAGES_STORAGE_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw) as MessageRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalMessages(records: MessageRecord[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(MESSAGES_STORAGE_KEY, JSON.stringify(records));
}

export async function createConversation(
  participantA: string,
  participantB: string,
  relatedJobId?: string,
): Promise<ConversationRecord> {
  if (!participantA.trim() || !participantB.trim()) {
    throw new Error("Both participants are required");
  }

  const normalizedA = participantA.trim();
  const normalizedB = participantB.trim();

  if (USE_SUPABASE) {
    try {
      const client = getSupabaseClient();
      const { data: existingRows } = await client
        .from("conversations")
        .select("id, participant_a, participant_b, related_job_id, created_at, updated_at")
        .or(
          `and(participant_a.eq.${normalizedA},participant_b.eq.${normalizedB}),and(participant_a.eq.${normalizedB},participant_b.eq.${normalizedA})`,
        )
        .order("updated_at", { ascending: false })
        .limit(1);

      const existing = existingRows?.[0];
      if (existing) {
        return {
          id: existing.id as string,
          participantA: existing.participant_a as string,
          participantB: existing.participant_b as string,
          relatedJobId: (existing.related_job_id as string | null) ?? undefined,
          createdAt: existing.created_at as string,
          updatedAt: existing.updated_at as string,
        };
      }

      const { data, error } = await client
        .from("conversations")
        .insert({
          participant_a: normalizedA,
          participant_b: normalizedB,
          related_job_id: relatedJobId ?? null,
        })
        .select("id, participant_a, participant_b, related_job_id, created_at, updated_at")
        .single();

      if (!error && data) {
        return {
          id: data.id as string,
          participantA: data.participant_a as string,
          participantB: data.participant_b as string,
          relatedJobId: (data.related_job_id as string | null) ?? undefined,
          createdAt: data.created_at as string,
          updatedAt: data.updated_at as string,
        };
      }
    } catch {
      // Fall through to local storage.
    }
  }

  const existing = readLocalConversations().find((conversation) => {
    const directMatch =
      conversation.participantA === normalizedA && conversation.participantB === normalizedB;
    const reverseMatch =
      conversation.participantA === normalizedB && conversation.participantB === normalizedA;
    const sameJob = (conversation.relatedJobId ?? "") === (relatedJobId ?? "");
    return (directMatch || reverseMatch) && sameJob;
  });

  if (existing) {
    return existing;
  }

  const now = new Date().toISOString();
  const nextConversation: ConversationRecord = {
    id: createId(),
    participantA: normalizedA,
    participantB: normalizedB,
    relatedJobId,
    createdAt: now,
    updatedAt: now,
  };

  const existingConversations = readLocalConversations();
  saveLocalConversations([nextConversation, ...existingConversations]);
  return nextConversation;
}

export async function sendMessage(
  conversationId: string,
  senderId: string,
  text: string,
): Promise<MessageRecord> {
  const normalizedText = text.trim();
  if (!conversationId.trim() || !senderId.trim() || !normalizedText) {
    throw new Error("Conversation, sender, and text are required");
  }

  if (USE_SUPABASE) {
    try {
      const client = getSupabaseClient();

      const { data, error } = await client
        .from("messages")
        .insert({
          conversation_id: conversationId,
          sender_id: senderId,
          text: normalizedText,
        })
        .select("id, conversation_id, sender_id, text, created_at")
        .single();

      if (!error && data) {
        await client
          .from("conversations")
          .update({ updated_at: new Date().toISOString() })
          .eq("id", conversationId);

        return {
          id: data.id as string,
          conversationId: data.conversation_id as string,
          senderId: data.sender_id as string,
          text: data.text as string,
          createdAt: data.created_at as string,
        };
      }
    } catch {
      // Fall through to local storage.
    }
  }

  const nextMessage: MessageRecord = {
    id: createId(),
    conversationId,
    senderId,
    text: normalizedText,
    createdAt: new Date().toISOString(),
  };

  const allMessages = readLocalMessages();
  saveLocalMessages([...allMessages, nextMessage]);

  const conversations = readLocalConversations();
  const updatedConversations = conversations.map((conversation) =>
    conversation.id === conversationId
      ? { ...conversation, updatedAt: nextMessage.createdAt }
      : conversation,
  );
  saveLocalConversations(updatedConversations);

  return nextMessage;
}

export async function getConversationsForUser(
  userId: string,
): Promise<ConversationRecord[]> {
  if (!userId.trim()) return [];

  if (USE_SUPABASE) {
    try {
      const client = getSupabaseClient();
      const { data, error } = await client
        .from("conversations")
        .select("id, participant_a, participant_b, related_job_id, created_at, updated_at")
        .or(`participant_a.eq.${userId},participant_b.eq.${userId}`)
        .order("updated_at", { ascending: false });

      if (!error && data) {
        return data.map((row) => ({
          id: row.id as string,
          participantA: row.participant_a as string,
          participantB: row.participant_b as string,
          relatedJobId: (row.related_job_id as string | null) ?? undefined,
          createdAt: row.created_at as string,
          updatedAt: row.updated_at as string,
        }));
      }
    } catch {
      // Fall through to local storage.
    }
  }

  return readLocalConversations()
    .filter((conversation) =>
      conversation.participantA === userId || conversation.participantB === userId,
    )
    .sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    );
}

export async function getMessages(conversationId: string): Promise<MessageRecord[]> {
  if (!conversationId.trim()) return [];

  if (USE_SUPABASE) {
    try {
      const client = getSupabaseClient();
      const { data, error } = await client
        .from("messages")
        .select("id, conversation_id, sender_id, text, created_at")
        .eq("conversation_id", conversationId)
        .order("created_at", { ascending: true });

      if (!error && data) {
        return data.map((row) => ({
          id: row.id as string,
          conversationId: row.conversation_id as string,
          senderId: row.sender_id as string,
          text: row.text as string,
          createdAt: row.created_at as string,
        }));
      }
    } catch {
      // Fall through to local storage.
    }
  }

  return readLocalMessages()
    .filter((message) => message.conversationId === conversationId)
    .sort(
      (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    );
}

export async function getConversationById(
  conversationId: string,
): Promise<ConversationRecord | null> {
  if (!conversationId.trim()) return null;

  if (USE_SUPABASE) {
    try {
      const client = getSupabaseClient();
      const { data, error } = await client
        .from("conversations")
        .select("id, participant_a, participant_b, related_job_id, created_at, updated_at")
        .eq("id", conversationId)
        .maybeSingle();

      if (!error && data) {
        return {
          id: data.id as string,
          participantA: data.participant_a as string,
          participantB: data.participant_b as string,
          relatedJobId: (data.related_job_id as string | null) ?? undefined,
          createdAt: data.created_at as string,
          updatedAt: data.updated_at as string,
        };
      }
    } catch {
      // Fall through to local storage.
    }
  }

  return readLocalConversations().find((item) => item.id === conversationId) ?? null;
}
