import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Terms of Service",
  description: "HalolWork terms of service.",
};

export default function TermsPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-8 sm:px-8">
        <Navbar />

        <section className="space-y-3 rounded-3xl border border-slate-200 bg-white p-6 dark:border-cyan-900/50 dark:bg-slate-900/70">
          <h1 className="font-[var(--font-heading)] text-3xl font-semibold">Terms of Service</h1>
          <p className="text-sm text-slate-700 dark:text-slate-200">
            HalolWork is provided as-is for marketplace discovery, verification flows,
            and subscription demo features.
          </p>
          <p className="text-sm text-slate-700 dark:text-slate-200">
            Users are responsible for lawful use of posted content, job requests, and
            communication on the platform.
          </p>
          <p className="text-sm text-slate-700 dark:text-slate-200">
            Before production release, finalize legal terms with your legal advisor and
            replace this placeholder policy text.
          </p>
        </section>
      </main>
    </div>
  );
}
