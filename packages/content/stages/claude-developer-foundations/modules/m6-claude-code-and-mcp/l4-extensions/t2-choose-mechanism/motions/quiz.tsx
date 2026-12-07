// 文と動きの対応 (問題)
// 0 「Claude Code が rm -rf を実行する前に、必ず止めたいです。」問いの文が出る。
// 1 「Claude の判断には任せず、決めた条件で止めます。」選択肢 A が出る。
// 2 「最も適切な置き場所は、どれでしょうか。」選択肢 B・C が出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CHOICES } from "./lib/choices";
import { QuizChoices, QuizHeading } from "./lib/quiz";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 3.0, 2.4]);
  return (
    <Stage>
      <QuizHeading text="実行の前に、必ず止める置き場所は？" amount={progress(at(0), 0, 0.45)} />
      <QuizChoices
        items={CHOICES}
        correct={2}
        amounts={[progress(at(1), 0.3, 0.45), progress(at(2), 0, 0.45), progress(at(2), 0.5, 0.45)]}
      />
    </Stage>
  );
}
