import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Privacy Policy",
  description: "HalolWork privacy policy.",
};

export default function PrivacyPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-8 sm:px-8">
        <Navbar />

        <section className="space-y-3 rounded-3xl border border-slate-200 bg-white p-6 dark:border-cyan-900/50 dark:bg-slate-900/70">
          <h1 className="font-[var(--font-heading)] text-3xl font-semibold">Privacy Policy</h1>
          <p className="text-sm text-slate-700 dark:text-slate-200">
            HalolWork collects only the data needed to provide marketplace, verification,
            and billing demo functionality.
          </p>
          <p className="text-sm text-slate-700 dark:text-slate-200">
            In demo mode, some data may be stored in your browser localStorage. You can
            clear this data any time from Settings.
          </p>
          <p className="text-sm text-slate-700 dark:text-slate-200">
            For production use, configure Supabase security policies and review data
            retention and access controls before launch.
          </p>
        </section>
      </main>
    </div>
  );
}
