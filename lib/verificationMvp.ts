import { incrementWorkerVerifiedJobsByName } from "@/lib/marketplaceMvp";

export type VerificationStatus =
  | "pending"
  | "completed"
  | "suspicious"
  | "Pending Review"
  | "Valid"
  | "Suspicious";

export type VerificationRecord = {
  token: string;
  userId?: string;
  userEmail?: string;
  offerTitle: string;
  agencyName: string;
  country: string;
  contactInfo: string;
  amountRequested: string;
  notes: string;
  status: VerificationStatus;
  createdAt: string;
  jobId?: string;
  applicationId?: string;
  workerName?: string;
  clientName?: string;
  workTitle?: string;
};

const STORAGE_KEY = "halolwork:mvp-verifications";

function safeRead(): VerificationRecord[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw) as VerificationRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveAll(records: VerificationRecord[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

export function getAllVerifications() {
  return safeRead();
}

export function getVerificationsByUserId(userId: string) {
  return safeRead().filter((record) => record.userId === userId);
}

export function getVerificationByToken(token: string) {
  return safeRead().find((item) => item.token === token) ?? null;
}

export function saveVerification(record: VerificationRecord) {
  const records = safeRead();
  const deduped = records.filter((item) => item.token !== record.token);
  saveAll([record, ...deduped]);
}

export function normalizeVerificationStatus(
  status: VerificationStatus,
): "pending" | "completed" | "suspicious" {
  if (status === "completed" || status === "Valid") return "completed";
  if (status === "suspicious" || status === "Suspicious") return "suspicious";
  return "pending";
}

export function updateVerificationStatus(
  token: string,
  status: VerificationStatus,
) {
  const nextStatus: VerificationStatus = normalizeVerificationStatus(status);
  let shouldIncrementWorkerJobs = false;
  let workerNameToIncrement = "";

  const records = safeRead();
  const next = records.map((item) => {
    if (item.token !== token) return item;

    const currentStatus = normalizeVerificationStatus(item.status);
    if (currentStatus !== "completed" && nextStatus === "completed") {
      shouldIncrementWorkerJobs = true;
      workerNameToIncrement = item.workerName ?? item.agencyName;
    }

    return { ...item, status: nextStatus };
  });

  saveAll(next);

  if (shouldIncrementWorkerJobs && workerNameToIncrement.trim()) {
    incrementWorkerVerifiedJobsByName(workerNameToIncrement);
  }

  return next.find((item) => item.token === token) ?? null;
}

export function createVerificationToken() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
