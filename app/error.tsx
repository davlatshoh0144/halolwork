"use client";

import AppErrorFallback from "@/components/AppErrorFallback";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return <AppErrorFallback message={error.message} onRetry={reset} />;
}

