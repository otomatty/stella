// 文と動きの対応 (問題)
// 0 「いまは、質問のたびに、規約の PDF を base64 にして送っています。」左の状況の札が出る。
// 1 「リクエストを小さくしたいとき、最も適切な変更は、どれでしょうか。」A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseCard, Choices, progress, Stage, useBeats } from "./lib/kit";
import { choices, rows } from "./lib/quiz-data";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.4]);
  return (
    <Stage>
      <CaseCard title="いまの送り方" rows={rows} amount={progress(at(0), 0, 0.5)} />
      <Choices
        items={choices}
        amounts={[0, 1, 2].map((i) => progress(at(1), 1.2 + i * 0.6, 0.4))}
      />
    </Stage>
  );
}
