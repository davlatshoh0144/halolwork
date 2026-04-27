"use client";

import Navbar from "@/components/Navbar";
import { FormEvent, useState } from "react";

export default function DemoPage() {
  const [form, setForm] = useState({
    name: "",
    telegram: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    setForm({ name: "", telegram: "", message: "" });
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#060f1b] text-slate-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 right-[-12rem] h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" />
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-8 sm:px-8">
        <Navbar />

        <section className="space-y-2">
          <h1 className="font-[var(--font-heading)] text-3xl font-semibold sm:text-4xl">
            Request a Demo
          </h1>
          <p className="text-sm text-slate-300 sm:text-base">
            Tell us about your team and how HalolWork can help.
          </p>
        </section>

        <form
          onSubmit={handleSubmit}
          className="max-w-3xl rounded-3xl border border-cyan-300/20 bg-[#0b1728] p-6 shadow-[0_20px_80px_-30px_rgba(34,211,238,0.45)]"
        >
          <div className="space-y-4">
            <label className="flex flex-col gap-2 text-sm">
              <span className="text-slate-300">Name</span>
              <input
                required
                value={form.name}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, name: event.target.value }))
                }
                placeholder="Your full name"
                className="rounded-2xl border border-cyan-200/20 bg-[#081223] px-4 py-3 outline-none transition focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/30"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm">
              <span className="text-slate-300">Telegram username</span>
              <input
                required
                value={form.telegram}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, telegram: event.target.value }))
                }
                placeholder="@username"
                className="rounded-2xl border border-cyan-200/20 bg-[#081223] px-4 py-3 outline-none transition focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/30"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm">
              <span className="text-slate-300">Message</span>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, message: event.target.value }))
                }
                placeholder="Tell us how HalolWork can support your local hiring flow."
                className="rounded-2xl border border-cyan-200/20 bg-[#081223] px-4 py-3 outline-none transition focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/30"
              />
            </label>
          </div>

          <button
            type="submit"
            className="mt-6 rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-[#042635] transition hover:bg-cyan-300"
          >
            Submit Demo Request
          </button>

          {submitted && (
            <p className="mt-4 rounded-2xl border border-emerald-300/40 bg-emerald-500/15 px-4 py-3 text-sm text-emerald-100">
              Demo request sent successfully. Our team will contact you soon.
            </p>
          )}
        </form>
      </main>
    </div>
  );
}
