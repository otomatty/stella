import type { MotionProps } from "../../../../../../../remotion/motions";
import { QuizLayout } from "./lib/quiz-layout";
import { progress, useBeats } from "./lib/shared";

export default function QuizAnswer({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <QuizLayout
      visible={[1, 1, 1]}
      correct={progress(at(0))}
      reason={progress(at(1))}
      explainA={progress(at(2))}
      rewrite={progress(at(3))}
    />
  );
}
