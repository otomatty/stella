// 文と動きの対応 (左に記録、右に選択肢)
// 0 「注文サポートが、三つの品番の在庫を、並べて照会しました。」assistant の行 (tool_use ×3) が出る。
// 1 「user の発言は説明のテキストから始まり、API は 400 を返しました。」user の行と API の行が出て、テキストをピンクの枠で囲む。
// 2 「最も適切な直し方は、どれでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView } from "./lib/case";
import { Choices } from "./lib/choices";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 4.2, 2.2]);
  return (
    <Stage>
      <CaseView
        r1={progress(at(0), 0, 0.4)}
        r2={progress(at(1), 0, 0.4)}
        frame={progress(at(1), 2.0, 0.3) * (1 - progress(at(2), 0, 0.3))}
      />
      <Choices amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.5, 0.4))} />
    </Stage>
  );
}
