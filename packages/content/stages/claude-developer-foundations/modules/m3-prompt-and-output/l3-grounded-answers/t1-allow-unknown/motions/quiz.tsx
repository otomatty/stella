// 文と動きの対応 (左に状況といまの指示、右に選択肢)
// 0 「規約にない質問に、Claude が作り話で答えました。」状況の吹き出しが出る。
// 1 「いまの指示は、規約の内容で答えるよう頼むだけです。」いまの指示のコードが出る。
// 2 「最も適切な直し方は、どれでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { QuizBoard } from "./lib/kit";
import { quiz, quizExtra } from "./lib/quiz-data";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.2, 2.6, 1.8]);
  return (
    <Stage>
      <QuizBoard
        data={quiz}
        extra={quizExtra}
        time={time}
        bubble={progress(at(0), 0, 0.45)}
        extraAmount={progress(at(1), 0, 0.45)}
        choiceAmounts={[0, 1, 2].map((i) => progress(at(2), i * 0.55, 0.4))}
      />
    </Stage>
  );
}
