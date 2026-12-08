// 文と動きの対応 (左に状況と応答の引用、右に選択肢)
// 0 「PDF を 2 冊送り、返品規約は 2 冊目です。」状況の吹き出しが出る。
// 1 「応答の引用には、次の位置が付いていました。」応答の引用のコードが出る。
// 2 「開くべき位置として最も適切なものは、どれでしょうか。」選択肢 A・B・C が順に出る。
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
