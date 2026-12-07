// 文と動きの対応 (問題)
// 0 「注文サポートは、返品の規約の PDF を、file_id で指しています。」左の記録の札が出る。
// 1 「PDF の渡し方として、最も適切な変更は、どれでしょうか。」A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseCard, Choices, progress, Stage, useBeats } from "./lib/kit";
import { choices, rows } from "./lib/quiz-data";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 3.6]);
  return (
    <Stage>
      <CaseCard title="移す前の記録" rows={rows} amount={progress(at(0), 0, 0.5)} />
      <Choices
        items={choices}
        font={26}
        amounts={[0, 1, 2].map((i) => progress(at(1), 1.0 + i * 0.6, 0.4))}
      />
    </Stage>
  );
}
