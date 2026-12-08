// 文と動きの対応 (問題)
// 0 「受信した問い合わせの本文を、Claude に要約してもらいます。」左の状況の図が出る。
// 1 「本文の渡し方として、最も適切なものは、どれでしょうか。」問いの文と、A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView } from "./lib/case-view";
import { choices, QUESTION } from "./lib/quiz-data";
import { progress, Stage, useBeats } from "./lib/shared";
import { Choices, Question } from "./lib/ui";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.4]);
  return (
    <Stage>
      <g opacity={progress(at(0), 0, 0.4)}>
        <CaseView />
      </g>
      <Question lines={QUESTION} amount={progress(at(1), 0, 0.4)} />
      <Choices
        items={choices}
        amounts={[0, 1, 2].map((i) => progress(at(1), 0.8 + i * 0.5, 0.4))}
      />
    </Stage>
  );
}
