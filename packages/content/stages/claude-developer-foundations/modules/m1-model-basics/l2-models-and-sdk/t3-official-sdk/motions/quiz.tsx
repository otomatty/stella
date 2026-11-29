import type { MotionProps } from "../../../../../../../remotion/motions";
import { QuizLayout } from "./lib/quiz-layout";
import { progress, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats);
  // 問いを 40 字以内の 2 文に分けたので、選択肢は最後の index 3 で出す。
  return <QuizLayout visible={[0, 1, 2].map((index) => progress(at(3), index * 0.2, 0.5))} />;
}
