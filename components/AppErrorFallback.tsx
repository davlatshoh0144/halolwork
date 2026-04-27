"use client";

type AppErrorFallbackProps = {
  message?: string;
  onRetry?: () => void;
};

export default function AppErrorFallback({ message, onRetry }: AppErrorFallbackProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-sm">
        <h1 className="text-xl font-semibold text-slate-900">Something went wrong</h1>
        <p className="mt-2 text-sm text-slate-600">{message || "Please try again in a moment."}</p>
        {onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            className="mt-5 w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white"
          >
            Try again
          </button>
        ) : null}
      </div>
    </main>
  );
}

