"use client";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { sampleWorkers, type WorkerProfile } from "@/lib/marketplaceMvp";
import { getWorkerProfiles } from "@/lib/workersRepository";
import { useLanguage } from "@/components/LanguageProvider";

export default function WorkersPage() {
  const { t } = useLanguage();
  const [skillFilter, setSkillFilter] = useState("__ALL__");
  const [cityFilter, setCityFilter] = useState("__ALL__");
  const [createdWorkers, setCreatedWorkers] = useState<WorkerProfile[]>([]);
  const [loadError, setLoadError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isCancelled = false;

    async function loadWorkers() {
      try {
        const profiles = await getWorkerProfiles();
        if (!isCancelled) {
          setCreatedWorkers(profiles);
          setLoadError("");
          setIsLoading(false);
        }
      } catch {
        if (!isCancelled) {
          setCreatedWorkers([]);
          setLoadError(t("workersLoadError"));
          setIsLoading(false);
        }
      }
    }

    void loadWorkers();

    return () => {
      isCancelled = true;
    };
  }, [t]);

  const allWorkers = useMemo(() => {
    const dedupedSampleWorkers = sampleWorkers.filter(
      (sample) => !createdWorkers.some((created) => created.id === sample.id),
    );
    return [...createdWorkers, ...dedupedSampleWorkers];
  }, [createdWorkers]);

  const skills = useMemo(
    () => ["__ALL__", ...Array.from(new Set(allWorkers.map((worker) => worker.skill)))],
    [allWorkers, t],
  );
  const cities = useMemo(
    () => ["__ALL__", ...Array.from(new Set(allWorkers.map((worker) => worker.city)))],
    [allWorkers, t],
  );

  const filteredWorkers = useMemo(
    () =>
      allWorkers.filter(
        (worker) =>
          (skillFilter === "__ALL__" || worker.skill === skillFilter) &&
          (cityFilter === "__ALL__" || worker.city === cityFilter),
      ),
    [allWorkers, cityFilter, skillFilter, t],
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 right-[-10rem] h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" />
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-8 sm:px-8">
        <Navbar />

        <section className="space-y-2">
          <h1 className="font-[var(--font-heading)] text-3xl font-semibold sm:text-4xl">
            {t("workersTitle")}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            {t("workersSubtitle")}
          </p>
        </section>

        {loadError && (
          <p className="rounded-2xl border border-rose-300/40 bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-100">
            {loadError}
          </p>
        )}

        <section className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-cyan-900/50 dark:bg-slate-900/70">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm">
              <span className="text-slate-600 dark:text-slate-300">{t("workersFilterSkill")}</span>
              <select
                value={skillFilter}
                onChange={(event) => setSkillFilter(event.target.value)}
                className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-300/70 dark:border-cyan-900/60 dark:bg-slate-900 dark:text-slate-100"
              >
                {skills.map((skill) => (
                  <option key={skill} value={skill}>
                    {skill === "__ALL__" ? t("commonAll") : skill}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-2 text-sm">
              <span className="text-slate-600 dark:text-slate-300">{t("workersFilterCity")}</span>
              <select
                value={cityFilter}
                onChange={(event) => setCityFilter(event.target.value)}
                className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-300/70 dark:border-cyan-900/60 dark:bg-slate-900 dark:text-slate-100"
              >
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city === "__ALL__" ? t("commonAll") : city}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>

        {isLoading ? (
          <section className="grid gap-4 md:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={`worker-skeleton-${index}`}
                className="h-56 animate-pulse rounded-3xl border border-slate-200 bg-white/70 dark:border-cyan-900/50 dark:bg-slate-900/40"
              />
            ))}
          </section>
        ) : (
          <section className="grid gap-4 md:grid-cols-2">
            {filteredWorkers.map((worker) => (
              <article
                key={worker.id}
                className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_20px_80px_-30px_rgba(34,211,238,0.35)] dark:border-cyan-900/50 dark:bg-slate-900/70 dark:shadow-[0_20px_80px_-30px_rgba(34,211,238,0.45)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-[var(--font-heading)] text-xl font-semibold">
                      {worker.name}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      {worker.skill} / {worker.city}
                    </p>
                  </div>
                  <span className="rounded-full border border-cyan-500/30 bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-700 dark:border-cyan-300/30 dark:bg-cyan-400/10 dark:text-cyan-200">
                    {t("feedTrustPrefix")} {worker.trustScore}
                  </span>
                </div>

                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{worker.bio}</p>

                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-cyan-900/60 dark:bg-slate-900">
                    <p className="text-xs text-slate-500 dark:text-slate-400">{t("workersVerifiedJobs")}</p>
                    <p className="mt-1 font-semibold text-slate-900 dark:text-slate-100">{worker.verifiedJobs}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-cyan-900/60 dark:bg-slate-900">
                    <p className="text-xs text-slate-500 dark:text-slate-400">{t("workersPrice")}</p>
                    <p className="mt-1 font-semibold text-slate-900 dark:text-slate-100">{worker.hourlyPrice}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{worker.dayPrice}</p>
                  </div>
                </div>

                <Link
                  href={`/workers/${worker.id}`}
                  className="mt-4 inline-flex rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-[#042635] transition hover:bg-cyan-300"
                >
                  {t("workersViewProfile")}
                </Link>
              </article>
            ))}
          </section>
        )}

        {!isLoading && filteredWorkers.length === 0 && (
          <p className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600 dark:border-cyan-900/60 dark:bg-slate-900 dark:text-slate-300">
            {t("workersNoMatches")}
          </p>
        )}
      </main>
    </div>
  );
}
