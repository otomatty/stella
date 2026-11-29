import type { MotionProps } from "../../../../../../../remotion/motions";
import { QuizLayout } from "./lib/quiz-layout";
import { progress, useBeats } from "./lib/shared";

export default function QuizAnswer({ beats }: MotionProps) {
  const at = useBeats(beats);
  // 文を分けた順に、正解 → 理由 → 環境変数 → コードの修正を出す。
  return (
    <QuizLayout
      visible={[1, 1, 1]}
      correct={progress(at(0))}
      reason={progress(at(2))}
      environment={progress(at(3))}
      fix={progress(at(4))}
    />
  );
}
