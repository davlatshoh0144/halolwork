export async function logEvent(event: string, meta?: Record<string, unknown>) {
  try {
    await fetch("/api/analytics/log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event, meta }),
    });
  } catch {
    // no-op in client
  }
}

