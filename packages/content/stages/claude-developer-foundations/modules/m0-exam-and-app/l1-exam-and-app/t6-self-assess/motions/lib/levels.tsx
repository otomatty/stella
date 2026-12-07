import { colors } from "./parts";

export const LEVELS = {
  ok: { label: "説明できる", color: colors.ok },
  vague: { label: "あいまい", color: colors.accent },
  none: { label: "知らない", color: colors.mute },
} as const;
