import type { PlacementDetails } from "@/lib/placement-api";

const retryTimeFormat = new Intl.DateTimeFormat("ja-JP", {
  timeZone: "Asia/Tokyo",
  month: "long",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hourCycle: "h23",
});

export function placementRetryLabel(retryAt: string): string {
  return `${retryTimeFormat.format(new Date(retryAt))} から再受験できます`;
}

export function placementPhase(details: PlacementDetails | null, unlocked: boolean) {
  if (unlocked) return "passed";
  if (!details) return "loading";
  if (details.status === "code") {
    return details.problems?.length && details.problems.every(({ passed }) => passed)
      ? "passed"
      : "code";
  }
  if (details.retry_at) return "waiting";
  if (details.available && details.questions?.length) return "quiz";
  return "unavailable";
}

export function hasAllPlacementAnswers(
  questions: readonly { id: string }[],
  answers: ReadonlyMap<string, readonly string[]>,
): boolean {
  return questions.length > 0 && questions.every(({ id }) => Boolean(answers.get(id)?.length));
}
