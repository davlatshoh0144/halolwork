export default function PageSkeleton() {
  return (
    <main className="min-h-screen bg-slate-100 p-4">
      <div className="mx-auto w-full max-w-md animate-pulse rounded-2xl bg-white p-5 shadow-sm">
        <div className="h-6 w-40 rounded bg-slate-200" />
        <div className="mt-2 h-4 w-56 rounded bg-slate-200" />
        <div className="mt-6 space-y-3">
          <div className="h-12 rounded-xl bg-slate-200" />
          <div className="h-12 rounded-xl bg-slate-200" />
          <div className="h-12 rounded-xl bg-slate-200" />
        </div>
      </div>
    </main>
  );
}

