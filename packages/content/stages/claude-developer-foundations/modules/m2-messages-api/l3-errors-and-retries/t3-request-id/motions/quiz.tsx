// 文と動きの対応 (左に失敗とログ、右に選択肢)
// 0 「注文 R42 の呼び出しが失敗し、サポートに問い合わせます。」左に失敗の文が出る。
// 1 「ログには、時刻とエラーしかありません。」左にログの枠が出る。
// 2 「最も適切な追加の記録は、どれでしょうか。」選択肢 A・B・C が順に出る。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { items, Problem } from "./lib/problem";
import { ChoiceCards } from "./lib/quiz";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.0, 2.4, 2.6]);
  return (
    <Stage>
      <Problem show={Math.min(progress(at(0), 0, 0.45), 1)} time={time} />
      <ChoiceCards items={items} amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.55, 0.4))} />
    </Stage>
  );
}
