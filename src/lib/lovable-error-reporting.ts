export function reportLovableError(error: unknown, metadata?: Record<string, unknown>) {
  console.error("App error:", error, metadata);
}
