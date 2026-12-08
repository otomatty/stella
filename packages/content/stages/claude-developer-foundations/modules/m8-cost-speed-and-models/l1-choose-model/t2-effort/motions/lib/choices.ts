import type { Choice } from "./kit";

export const choices: readonly Choice[] = [
  { id: "A", lines: ["effort に medium を", "書き足して評価する"], tag: "既定と同じ" },
  { id: "B", lines: ["effort を low にして", "評価する"], tag: "かける量を下げる" },
  { id: "C", lines: ["max_tokens を小さくして", "評価する"], tag: "途中で切れる" },
];
