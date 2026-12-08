// 文と動きの対応 (答え)
// 0 「答えは B です。」B に丸、1 理由、2 A に ✕、3 C に ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { AnswerScene, useBeats } from "./lib/kit";
import { lines, options, question } from "./lib/quiz-data";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.2, 4.2, 4.2, 5.2]);
  return (
    <AnswerScene
      at={at}
      lines={lines}
      question={question}
      options={options}
      answer={1}
      rejectOrder={[0, 2]}
    />
  );
}
