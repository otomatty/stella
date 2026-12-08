// 文と動きの対応 (答え)
// 0 「答えは A です。」A に丸、1 理由、2 B に ✕、3 C に ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { AnswerScene, useBeats } from "./lib/kit";
import { lines, options, question } from "./lib/data";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.2, 5.2, 4.2, 4.2]);
  return (
    <AnswerScene
      at={at}
      lines={lines}
      question={question}
      options={options}
      answer={0}
      rejectOrder={[1, 2]}
    />
  );
}
