import { useEffect, useState } from "react";
import { fetchBookCapabilities } from "@/lib/books-api";

export function useBookCapabilities(userId: string | null) {
  const [result, setResult] = useState<{ userId: string; enabled: boolean } | null>(null);
  useEffect(() => {
    setResult(null);
    if (!userId) return;
    const controller = new AbortController();
    const finish = (enabled: boolean) => {
      if (!controller.signal.aborted) setResult({ userId, enabled });
    };
    void fetchBookCapabilities(controller.signal).then(
      ({ enabled }) => finish(enabled),
      () => finish(false),
    );
    return () => controller.abort();
  }, [userId]);

  if (!userId) return { enabled: false, loading: false };
  return result?.userId === userId
    ? { enabled: result.enabled, loading: false }
    : { enabled: false, loading: true };
}
