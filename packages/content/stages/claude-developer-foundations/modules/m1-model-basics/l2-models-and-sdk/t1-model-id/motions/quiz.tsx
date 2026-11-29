import type { MotionProps } from "../../../../../../../remotion/motions";
import { QuizLayout } from "./lib/quiz-layout";
import { progress, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats);
  // 状況説明を 2 文に分けたので、問いは index 3。
  return <QuizLayout visible={[0, 1, 2].map((index) => progress(at(3), index * 0.2, 0.5))} />;
}
