// 文と動きの対応 (問題)
// 0 「要約と出荷確認は、同じ中継を使っています。」左の許可リストの図が出る。
// 1 「共有の許可リストには、二つの宛先が入っています。」(選択肢が出る前の間)
// 2 「要約から example.com への送信を、送る前に止めたいと思います。」問いの文が出る。
// 3 「どうすればよいでしょうか。」A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView } from "./lib/case-view";
import { choices, QUESTION } from "./lib/quiz-data";
import { progress, Stage, useBeats } from "./lib/shared";
import { Choices, Question } from "./lib/ui";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 4.6, 4.4, 2.0]);
  return (
    <Stage>
      <CaseView amount={progress(at(0), 0, 0.5)} record={progress(at(1), 1.5, 0.5)} />
      <Question lines={QUESTION} amount={progress(at(2), 0.3, 0.4)} />
      <Choices
        items={choices}
        amounts={[0, 1, 2].map((i) => progress(at(3), 0.2 + i * 0.5, 0.4))}
      />
    </Stage>
  );
}
