"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import AuthGuard from "@/components/AuthGuard";
import { FormEvent, useState } from "react";
import { createWorkPost } from "@/lib/postsRepository";
import { useLanguage } from "@/components/LanguageProvider";

type WorkPostForm = {
  workTitle: string;
  skill: string;
  city: string;
  description: string;
  price: string;
  imageUrl: string;
  workerName: string;
  contactInfo: string;
};

const initialForm: WorkPostForm = {
  workTitle: "",
  skill: "",
  city: "",
  description: "",
  price: "",
  imageUrl: "",
  workerName: "",
  contactInfo: "",
};

export default function CreateFeedPostPage() {
  const { t } = useLanguage();
  const [form, setForm] = useState<WorkPostForm>(initialForm);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setErrorMessage("");

    try {
      await createWorkPost({
        workTitle: form.workTitle,
        skill: form.skill,
        city: form.city,
        description: form.description,
        price: form.price,
        imageUrl: form.imageUrl || undefined,
        workerName: form.workerName,
        contactInfo: form.contactInfo,
      });

      setIsSuccess(true);
      setForm(initialForm);
    } catch {
      setIsSuccess(false);
      setErrorMessage(t("feedPublishError"));
    }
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
            {t("feedCreateTitle")}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            {t("feedCreateSubtitle")}
          </p>
        </section>

        <AuthGuard>
          <form
            onSubmit={handleSubmit}
            className="max-w-4xl rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_80px_-30px_rgba(34,211,238,0.35)] dark:border-cyan-900/50 dark:bg-slate-900/70 dark:shadow-[0_20px_80px_-30px_rgba(34,211,238,0.45)]"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { key: "workTitle", label: t("feedFieldWorkTitle") },
                { key: "skill", label: t("feedFieldSkill") },
                { key: "city", label: t("feedFieldCity") },
                { key: "price", label: t("feedFieldPrice") },
                { key: "workerName", label: t("feedFieldWorkerName") },
                { key: "contactInfo", label: t("feedFieldContactInfo") },
                { key: "imageUrl", label: t("feedFieldImageUrlOptional"), required: false },
              ].map((field) => (
                <label key={field.key} className={`flex flex-col gap-2 text-sm ${field.key === "imageUrl" ? "sm:col-span-2" : ""}`}>
                  <span className="text-slate-600 dark:text-slate-300">{field.label}</span>
                  <input
                    required={field.required !== false}
                    value={form[field.key as keyof WorkPostForm]}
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
                  placeholder={t("feedDescriptionPlaceholder")}
                />
              </label>
            </div>

            <button
              type="submit"
              className="mt-6 rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-[#053020] transition hover:bg-emerald-300"
            >
              {t("feedPublishPost")}
            </button>

            {isSuccess && (
              <div className="mt-4 rounded-2xl border border-emerald-300/40 bg-emerald-500/15 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-100">
                <p>{t("feedSuccessCreated")}</p>
                <Link href="/feed" className="mt-3 inline-flex rounded-full border border-emerald-300/50 bg-emerald-100 px-4 py-2 font-semibold text-emerald-800 transition hover:bg-emerald-200 dark:border-emerald-200/50 dark:bg-emerald-100/10 dark:text-emerald-100 dark:hover:bg-emerald-100/20">
                  {t("feedGoToFeed")}
                </Link>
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
