// 文と動きの対応 (問題の場面と同じ絵)
// 0 「答えは A です。」A に緑の○。 1 説明。 2 B に ✕。 3 C に ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { blocks, choices } from "./lib/quiz-data";
import { AnswerScene } from "./lib/quiz";

export default function Answer({ beats }: MotionProps) {
  return (
    <AnswerScene beats={beats} blocks={blocks} choices={choices} rejectBeats={[undefined, 2, 3]} />
  );
}
