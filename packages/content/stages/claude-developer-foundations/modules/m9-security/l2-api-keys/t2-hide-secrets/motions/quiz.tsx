// 文と動きの対応 (左に状況といまの設定、右に選択肢)
// 0 「注文サポートのエージェントは、外から届いた文章を読みます。」状況の枠 (青) が出る。
// 1 「いまは、環境変数にキーを置いています。」いまの設定の枠が出る。
// 2 「最も適切な渡し方は、どれでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { progress, QuizChoices, QuizLeft, Stage, useBeats, useSeconds } from "./lib/kit";
import { quiz } from "./lib/quiz-data";

export default function Quiz({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.6, 2.0, 2.0]);
  return (
    <Stage>
      <QuizLeft
        quiz={quiz}
        time={time}
        sit={progress(at(0), 0, 0.45)}
        code={progress(at(1), 0, 0.45)}
      />
      <QuizChoices quiz={quiz} amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.55, 0.4))} />
    </Stage>
  );
}
