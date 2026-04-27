import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="mt-10 border-t border-slate-200/80 bg-white/70 px-4 py-6 text-sm text-slate-600 dark:border-white/10 dark:bg-slate-900/40 dark:text-slate-300 sm:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3">
        <p>© {new Date().getFullYear()} HalolWork</p>
        <nav className="flex flex-wrap items-center gap-3">
          <Link href="/privacy" className="transition hover:text-cyan-700 dark:hover:text-cyan-100">
            Privacy
          </Link>
          <Link href="/terms" className="transition hover:text-cyan-700 dark:hover:text-cyan-100">
            Terms
          </Link>
          <Link href="/pricing" className="transition hover:text-cyan-700 dark:hover:text-cyan-100">
            Pricing
          </Link>
          <a
            href="mailto:contact@halolwork.uz"
            className="transition hover:text-cyan-700 dark:hover:text-cyan-100"
          >
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}
