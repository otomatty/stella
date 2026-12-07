// 文と動きの対応 (左に状況といまの頼み方、右に選択肢)
// 0 「長い手引きから、質問に答えさせています。」状況の吹き出しが出る。
// 1 「いまの頼み方は、手引きを渡して答えさせるだけです。」いまの頼み方のコードが出る。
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
