"use client";

import Navbar from "@/components/Navbar";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/LanguageProvider";

export default function OnboardingPage() {
  const { t } = useLanguage();
  const router = useRouter();

  function chooseRole(role: "worker" | "client") {
    window.localStorage.setItem("halolwork_user_role", role);
    if (role === "worker") {
      router.push("/workers/create-profile");
      return;
    }
    router.push("/post-job");
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 right-[-10rem] h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-8 sm:px-8">
        <Navbar />

        <section className="space-y-2">
          <h1 className="font-[var(--font-heading)] text-3xl font-semibold sm:text-4xl">
            {t("onboardingTitle")}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            {t("onboardingSubtitle")}
          </p>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <button
            type="button"
            onClick={() => chooseRole("worker")}
            className="text-left rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_80px_-30px_rgba(34,211,238,0.35)] transition hover:border-cyan-400/60 dark:border-cyan-900/50 dark:bg-slate-900/70 dark:shadow-[0_20px_80px_-30px_rgba(34,211,238,0.45)] dark:hover:border-cyan-300/45 dark:hover:bg-slate-900"
          >
            <h2 className="font-[var(--font-heading)] text-2xl font-semibold text-cyan-800 dark:text-cyan-100">
              {t("onboardingMasterTitle")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {t("onboardingMasterDescription")}
            </p>
          </button>

          <button
            type="button"
            onClick={() => chooseRole("client")}
            className="text-left rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_80px_-30px_rgba(16,185,129,0.3)] transition hover:border-emerald-400/60 dark:border-cyan-900/50 dark:bg-slate-900/70 dark:shadow-[0_20px_80px_-30px_rgba(16,185,129,0.4)] dark:hover:border-emerald-300/45 dark:hover:bg-slate-900"
          >
            <h2 className="font-[var(--font-heading)] text-2xl font-semibold text-emerald-700 dark:text-emerald-100">
              {t("onboardingClientTitle")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {t("onboardingClientDescription")}
            </p>
          </button>
        </section>
      </main>
    </div>
  );
}
