// 文と動きの対応 (左に状況と応答、右に選択肢)
// 0 「応答には、段落が 2 つあります。」状況の吹き出しが出る。
// 1 「1 段落目だけに、引用が付いています。」応答のシートが出る。
// 2 「利用者に見せる形として、最も適切なものはどれでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { QuizBoard } from "./lib/kit";
import { quiz, quizExtra } from "./lib/data";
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
