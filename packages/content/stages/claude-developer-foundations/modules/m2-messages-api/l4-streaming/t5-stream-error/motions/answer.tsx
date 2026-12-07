// 文と動きの対応 (答え)
// 0 「答えは C です。」C に丸、1 理由、2 A に ✕、3 B に ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { AnswerScene, useBeats } from "./lib/kit";
import { lines, options, question } from "./lib/data";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.2, 5.0, 5.4, 5.4]);
  return (
    <AnswerScene
      at={at}
      lines={lines}
      question={question}
      options={options}
      answer={2}
      rejectOrder={[0, 1]}
    />
  );
}
