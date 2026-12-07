// 文と動きの対応 (問題)
// 0 「入口の守りを、紛れた指示がすり抜けました。」左に「入口: すり抜けた」の札。
// 1 「指示は、処理にも届いています。」「処理: 指示が届いた」と「出口: 外への送信」が続く。
// 2 「ここで、注文情報が外へ出ない守りは、どれでしょうか。」問いの文と A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView } from "./lib/case-view";
import { choices, QUESTION } from "./lib/quiz-data";
import { progress, Stage, useBeats } from "./lib/shared";
import { Choices, Question } from "./lib/ui";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.0, 4.2]);
  return (
    <Stage>
      <CaseView amount={progress(at(0), 0, 0.5)} reach={progress(at(1), 0, 0.5)} />
      <Question lines={QUESTION} amount={progress(at(2), 0, 0.4)} />
      <Choices
        items={choices}
        amounts={[0, 1, 2].map((i) => progress(at(2), 0.8 + i * 0.5, 0.4))}
      />
    </Stage>
  );
}
