export const FEED_REACTIONS = [
  { id: "like", emoji: "\u{1F44D}" },
  { id: "fire", emoji: "\u{1F525}" },
  { id: "verified", emoji: "\u{2705}" },
  { id: "star", emoji: "\u{2B50}" },
  { id: "clap", emoji: "\u{1F44F}" },
] as const;

export type FeedReactionId = (typeof FEED_REACTIONS)[number]["id"];
export type FeedReactionCounts = Record<FeedReactionId, number>;

type ReactionsByPost = Record<string, FeedReactionCounts>;
const REACTIONS_STORAGE_KEY = "halolwork_feed_reactions";

function createEmptyCounts(): FeedReactionCounts {
  return {
    like: 0,
    fire: 0,
    verified: 0,
    star: 0,
    clap: 0,
  };
}

function readAllReactions(): ReactionsByPost {
  if (typeof window === "undefined") return {};
  const raw = window.localStorage.getItem(REACTIONS_STORAGE_KEY);
  if (!raw) return {};

  try {
    const parsed = JSON.parse(raw) as ReactionsByPost;
    if (!parsed || typeof parsed !== "object") return {};
    return parsed;
  } catch {
    return {};
  }
}

function saveAllReactions(next: ReactionsByPost) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(REACTIONS_STORAGE_KEY, JSON.stringify(next));
}

export function getReactionCounts(postId: string): FeedReactionCounts {
  const allReactions = readAllReactions();
  return {
    ...createEmptyCounts(),
    ...(allReactions[postId] ?? {}),
  };
}

export function incrementReaction(postId: string, reactionId: FeedReactionId): FeedReactionCounts {
  const allReactions = readAllReactions();
  const current = {
    ...createEmptyCounts(),
    ...(allReactions[postId] ?? {}),
  };

  const nextCounts: FeedReactionCounts = {
    ...current,
    [reactionId]: current[reactionId] + 1,
  };

  allReactions[postId] = nextCounts;
  saveAllReactions(allReactions);
  return nextCounts;
}