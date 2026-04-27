export type WorkerProfile = {
  id: string;
  userId?: string;
  userEmail?: string;
  name: string;
  skill: string;
  city: string;
  trustScore: number;
  verifiedJobs: number;
  hourlyPrice: string;
  dayPrice: string;
  bio: string;
};

export type WorkerFeedPost = {
  id: string;
  workerId: string;
  workerName: string;
  skill: string;
  city: string;
  description: string;
  trustScore: number;
  verifiedJobs: number;
  imageLabel: string;
};

export type JobPostRecord = {
  id: string;
  userId?: string;
  userEmail?: string;
  jobTitle: string;
  category: string;
  city: string;
  budget: string;
  description: string;
  contactInfo: string;
  createdAt: string;
};

export type JobApplicationRecord = {
  id: string;
  userId?: string;
  userEmail?: string;
  jobId: string;
  workerName: string;
  phoneOrTelegram: string;
  message: string;
  proposedPrice: string;
  estimatedTime: string;
  createdAt: string;
};

type StoredWorkerProfile = {
  id?: string;
  userId?: string;
  userEmail?: string;
  fullName: string;
  skill: string;
  city: string;
  contact: string;
  pricePerHour: string;
  pricePerDay: string;
  bio: string;
  verifiedJobs?: number;
};

export type WorkPostRecord = {
  id: string;
  userId?: string;
  userEmail?: string;
  workTitle: string;
  skill: string;
  city: string;
  description: string;
  price: string;
  imageUrl?: string;
  workerName: string;
  contactInfo: string;
  workerId?: string;
  createdAt: string;
};

const JOB_POSTS_STORAGE_KEY = "halolwork_job_requests";
const JOB_APPLICATIONS_STORAGE_KEY = "halolwork_job_applications";
const WORK_POSTS_STORAGE_KEY = "halolwork_work_posts";
const WORKER_STORAGE_KEY = "halolwork_worker_profiles";

export const sampleWorkers: WorkerProfile[] = [
  {
    id: "w1",
    name: "Jasur R.",
    skill: "Electrician",
    city: "Tashkent",
    trustScore: 96,
    verifiedJobs: 48,
    hourlyPrice: "$12/hr",
    dayPrice: "$85/day",
    bio: "Residential rewiring, smart home setup, and safety upgrades.",
  },
  {
    id: "w2",
    name: "Nodira K.",
    skill: "Plumber",
    city: "Samarkand",
    trustScore: 92,
    verifiedJobs: 35,
    hourlyPrice: "$10/hr",
    dayPrice: "$70/day",
    bio: "Leak repair, bathroom fitting, and urgent pipe diagnostics.",
  },
  {
    id: "w3",
    name: "Akmal T.",
    skill: "Builder",
    city: "Bukhara",
    trustScore: 89,
    verifiedJobs: 29,
    hourlyPrice: "$11/hr",
    dayPrice: "$76/day",
    bio: "Interior renovation and structural repair projects.",
  },
  {
    id: "w4",
    name: "Dilshod S.",
    skill: "Painter",
    city: "Tashkent",
    trustScore: 94,
    verifiedJobs: 41,
    hourlyPrice: "$9/hr",
    dayPrice: "$66/day",
    bio: "Modern finishing, facade paint, and moisture protection layers.",
  },
];

export const sampleFeedPosts: WorkerFeedPost[] = [
  {
    id: "p1",
    workerId: "w1",
    workerName: "Jasur R.",
    skill: "Electrician",
    city: "Tashkent",
    description:
      "Completed full apartment rewiring and installed energy-saving panel system.",
    trustScore: 96,
    verifiedJobs: 48,
    imageLabel: "Kitchen panel upgrade",
  },
  {
    id: "p2",
    workerId: "w2",
    workerName: "Nodira K.",
    skill: "Plumber",
    city: "Samarkand",
    description:
      "Replaced old bathroom pipes, fixed pressure issues, and tested leak safety.",
    trustScore: 92,
    verifiedJobs: 35,
    imageLabel: "Bathroom pipe restoration",
  },
  {
    id: "p3",
    workerId: "w3",
    workerName: "Akmal T.",
    skill: "Builder",
    city: "Bukhara",
    description:
      "Finished balcony reinforcement and weather-resistant tile installation.",
    trustScore: 89,
    verifiedJobs: 29,
    imageLabel: "Balcony structure repair",
  },
];

export const mockJobRequests: JobPostRecord[] = [
  {
    id: "j1",
    jobTitle: "Kitchen Electrical Upgrade",
    category: "Electrician",
    city: "Tashkent",
    budget: "$120",
    description: "Need full kitchen socket and lighting upgrade this weekend.",
    contactInfo: "@ali_home",
    createdAt: "2026-04-25T09:10:00.000Z",
  },
  {
    id: "j2",
    jobTitle: "Bathroom Pipe Leak Repair",
    category: "Plumber",
    city: "Samarkand",
    budget: "$70",
    description: "Urgent leakage near sink and wall pipe needs same-day fix.",
    contactInfo: "+998 90 111 22 33",
    createdAt: "2026-04-24T13:30:00.000Z",
  },
  {
    id: "j3",
    jobTitle: "Living Room Repaint",
    category: "Painter",
    city: "Bukhara",
    budget: "$95",
    description: "Two-coat repaint for 22m2 room, materials can be discussed.",
    contactInfo: "@nargiza_client",
    createdAt: "2026-04-23T16:20:00.000Z",
  },
  {
    id: "j4",
    jobTitle: "Balcony Tile Replacement",
    category: "Builder",
    city: "Tashkent",
    budget: "$140",
    description: "Replace old cracked tiles and waterproof balcony floor area.",
    contactInfo: "+998 93 444 55 66",
    createdAt: "2026-04-22T11:00:00.000Z",
  },
];

function readJobPosts(): JobPostRecord[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(JOB_POSTS_STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as JobPostRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveJobPosts(records: JobPostRecord[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(JOB_POSTS_STORAGE_KEY, JSON.stringify(records));
}

function readWorkPosts(): WorkPostRecord[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(WORK_POSTS_STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as WorkPostRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readJobApplications(): JobApplicationRecord[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(JOB_APPLICATIONS_STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as JobApplicationRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveJobApplications(records: JobApplicationRecord[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(JOB_APPLICATIONS_STORAGE_KEY, JSON.stringify(records));
}

function saveWorkPosts(records: WorkPostRecord[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(WORK_POSTS_STORAGE_KEY, JSON.stringify(records));
}

export function addJobRequest(record: Omit<JobPostRecord, "id" | "createdAt">) {
  const nextRecord: JobPostRecord = {
    ...record,
    id:
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
    createdAt: new Date().toISOString(),
  };
  const existing = readJobPosts();
  saveJobPosts([nextRecord, ...existing]);
  return nextRecord;
}

export function addJobPost(record: Omit<JobPostRecord, "id" | "createdAt">) {
  return addJobRequest(record);
}

export function getJobRequests() {
  return readJobPosts();
}

export function getJobRequestsByUserId(userId: string) {
  return readJobPosts().filter((job) => job.userId === userId);
}

export function getJobPosts() {
  return getJobRequests();
}

export function getJobRequestById(id: string) {
  const localJob = readJobPosts().find((job) => job.id === id);
  if (localJob) return localJob;
  return mockJobRequests.find((job) => job.id === id) ?? null;
}

export function addJobApplication(
  application: Omit<JobApplicationRecord, "id" | "createdAt">,
) {
  const nextApplication: JobApplicationRecord = {
    ...application,
    id:
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
    createdAt: new Date().toISOString(),
  };
  const existing = readJobApplications();
  saveJobApplications([nextApplication, ...existing]);
  return nextApplication;
}

export function getApplicationsByJobId(jobId: string) {
  return readJobApplications()
    .filter((application) => application.jobId === jobId)
    .sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
}

export function getJobApplicationsByUserId(userId: string) {
  return readJobApplications()
    .filter((application) => application.userId === userId)
    .sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
}

export function getAllJobApplications() {
  return readJobApplications();
}

export function getJobApplicationById(applicationId: string) {
  return readJobApplications().find((application) => application.id === applicationId) ?? null;
}

export function incrementWorkerVerifiedJobsByName(workerName: string) {
  if (typeof window === "undefined") return false;
  if (!workerName.trim()) return false;

  const raw = window.localStorage.getItem(WORKER_STORAGE_KEY);
  if (!raw) return false;

  try {
    const parsed = JSON.parse(raw) as StoredWorkerProfile[];
    if (!Array.isArray(parsed)) return false;

    const normalizedName = workerName.trim().toLowerCase();
    let hasChanges = false;
    const next = parsed.map((worker) => {
      if (worker.fullName.trim().toLowerCase() !== normalizedName) return worker;

      hasChanges = true;
      return {
        ...worker,
        verifiedJobs: (worker.verifiedJobs ?? 0) + 1,
      };
    });

    if (!hasChanges) return false;
    window.localStorage.setItem(WORKER_STORAGE_KEY, JSON.stringify(next));
    return true;
  } catch {
    return false;
  }
}

export function getWorkerById(id: string) {
  return sampleWorkers.find((worker) => worker.id === id) ?? null;
}

export function getPostsByWorkerId(workerId: string) {
  return sampleFeedPosts.filter((post) => post.workerId === workerId);
}

export function getPostById(id: string) {
  return sampleFeedPosts.find((post) => post.id === id) ?? null;
}

export function addWorkPost(record: Omit<WorkPostRecord, "id" | "createdAt">) {
  const nextRecord: WorkPostRecord = {
    ...record,
    id:
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
    createdAt: new Date().toISOString(),
  };
  const existing = readWorkPosts();
  saveWorkPosts([nextRecord, ...existing]);
  return nextRecord;
}

export function getWorkPosts() {
  return readWorkPosts();
}

export function getWorkPostsByUserId(userId: string) {
  return readWorkPosts().filter((post) => post.userId === userId);
}

export function deleteJobRequestById(id: string) {
  const records = readJobPosts();
  const nextRecords = records.filter((item) => item.id !== id);
  const deleted = nextRecords.length !== records.length;
  if (deleted) {
    saveJobPosts(nextRecords);
  }
  return deleted;
}

export function deleteWorkPostById(id: string) {
  const records = readWorkPosts();
  const nextRecords = records.filter((item) => item.id !== id);
  const deleted = nextRecords.length !== records.length;
  if (deleted) {
    saveWorkPosts(nextRecords);
  }
  return deleted;
}

export function deleteWorkerProfileById(id: string) {
  if (typeof window === "undefined") return false;
  const raw = window.localStorage.getItem(WORKER_STORAGE_KEY);
  if (!raw) return false;

  try {
    const parsed = JSON.parse(raw) as StoredWorkerProfile[];
    if (!Array.isArray(parsed)) return false;
    const nextRecords = parsed.filter((item) => item.id !== id);
    const deleted = nextRecords.length !== parsed.length;
    if (deleted) {
      window.localStorage.setItem(WORKER_STORAGE_KEY, JSON.stringify(nextRecords));
    }
    return deleted;
  } catch {
    return false;
  }
}

export function getWorkPostById(id: string) {
  return readWorkPosts().find((post) => post.id === id) ?? null;
}

export function getWorkPostsByWorker(workerId: string, workerName: string) {
  const normalizedName = workerName.trim().toLowerCase();
  return readWorkPosts().filter((post) => {
    const workerIdMatches = post.workerId === workerId;
    const workerNameMatches = post.workerName.trim().toLowerCase() === normalizedName;
    return workerIdMatches || workerNameMatches;
  });
}
