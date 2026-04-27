"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import AuthGuard from "@/components/AuthGuard";
import { FormEvent, useState } from "react";
import { createJobRequest } from "@/lib/jobsRepository";
import { useLanguage } from "@/components/LanguageProvider";

type FormState = {
  jobTitle: string;
  category: string;
  city: string;
  budget: string;
  description: string;
  contactInfo: string;
};

const initialState: FormState = {
  jobTitle: "",
  category: "",
  city: "",
  budget: "",
  description: "",
  contactInfo: "",
};

export default function PostJobPage() {
  const { t } = useLanguage();
  const [form, setForm] = useState<FormState>(initialState);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    try {
      await createJobRequest(form);
      setForm(initialState);
      setIsSuccess(true);
    } catch {
      setIsSuccess(false);
      setErrorMessage(t("postJobError"));
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 right-[-10rem] h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" />
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-8 sm:px-8">
        <Navbar />

        <section className="space-y-2">
          <h1 className="font-[var(--font-heading)] text-3xl font-semibold sm:text-4xl">
            {t("postJobTitle")}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            {t("postJobSubtitle")}
          </p>
        </section>

        <AuthGuard>
          <form
            onSubmit={handleSubmit}
            className="max-w-4xl rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_80px_-30px_rgba(34,211,238,0.35)] dark:border-cyan-900/50 dark:bg-slate-900/70 dark:shadow-[0_20px_80px_-30px_rgba(34,211,238,0.45)]"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { key: "jobTitle", label: t("postJobFieldJobTitle") },
                { key: "category", label: t("postJobFieldCategory") },
                { key: "city", label: t("postJobFieldCity") },
                { key: "budget", label: t("postJobFieldBudget") },
              ].map((field) => (
                <label key={field.key} className="flex flex-col gap-2 text-sm">
                  <span className="text-slate-600 dark:text-slate-300">{field.label}</span>
                  <input
                    required
                    value={form[field.key as keyof FormState]}
                    onChange={(event) =>
                      setForm((prev) => ({
                        ...prev,
                        [field.key]: event.target.value,
                      }))
                    }
                    className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/30 dark:border-cyan-900/60 dark:bg-slate-900 dark:text-slate-100"
                    placeholder={field.label}
                  />
                </label>
              ))}

              <label className="sm:col-span-2 flex flex-col gap-2 text-sm">
                <span className="text-slate-600 dark:text-slate-300">{t("commonDescription")}</span>
                <textarea
                  required
                  rows={4}
                  value={form.description}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, description: event.target.value }))
                  }
                  className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/30 dark:border-cyan-900/60 dark:bg-slate-900 dark:text-slate-100"
                  placeholder={t("postJobDescriptionPlaceholder")}
                />
              </label>

              <label className="sm:col-span-2 flex flex-col gap-2 text-sm">
                <span className="text-slate-600 dark:text-slate-300">{t("postJobFieldContactInfo")}</span>
                <input
                  required
                  value={form.contactInfo}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, contactInfo: event.target.value }))
                  }
                  className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/30 dark:border-cyan-900/60 dark:bg-slate-900 dark:text-slate-100"
                  placeholder={t("postJobContactPlaceholder")}
                />
              </label>
            </div>

            <button
              type="submit"
              className="mt-6 rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-[#042635] transition hover:bg-cyan-300"
            >
              {t("postJobPublish")}
            </button>

            {isSuccess && (
              <div className="mt-4 rounded-2xl border border-emerald-300/40 bg-emerald-500/15 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-100">
                <p>{t("postJobSuccess")}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link
                    href="/jobs"
                    className="rounded-full border border-emerald-300/50 bg-emerald-100 px-4 py-2 font-semibold text-emerald-800 transition hover:bg-emerald-200 dark:border-emerald-200/50 dark:bg-emerald-100/10 dark:text-emerald-100 dark:hover:bg-emerald-100/20"
                  >
                    {t("postJobViewJobs")}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setIsSuccess(false)}
                    className="rounded-full border border-cyan-500/40 bg-cyan-100 px-4 py-2 font-semibold text-cyan-800 transition hover:bg-cyan-200 dark:border-cyan-200/50 dark:bg-cyan-100/10 dark:text-cyan-100 dark:hover:bg-cyan-100/20"
                  >
                    {t("postJobAnother")}
                  </button>
                </div>
              </div>
            )}

            {errorMessage && (
              <p className="mt-4 rounded-2xl border border-rose-300/40 bg-rose-500/15 px-4 py-3 text-sm text-rose-700 dark:text-rose-100">
                {errorMessage}
              </p>
            )}
          </form>
        </AuthGuard>
      </main>
    </div>
  );
}
