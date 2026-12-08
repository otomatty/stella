// 文と動きの対応 (問題)
// 0 「返品の案内を点検する長い手順を、チームで共有します。」問いの文が出る。
// 1 「返品の点検以外の作業では、本文を読み込ませたくありません。」選択肢 A が出る。
// 2 「最も適切な置き場所は、どれでしょうか。」選択肢 B・C が出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CHOICES } from "./lib/choices";
import { QuizChoices, QuizHeading } from "./lib/quiz";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [2.8, 3.4, 2.2]);
  return (
    <Stage>
      <QuizHeading text="返品の点検の手順を置く場所は？" amount={progress(at(0), 0, 0.45)} />
      <QuizChoices
        items={CHOICES}
        amounts={[progress(at(1), 0.3, 0.45), progress(at(2), 0, 0.45), progress(at(2), 0.5, 0.45)]}
      />
    </Stage>
  );
}
