// 文と動きの対応 (左に応答の記録、右に選択肢)
// 0 「注文 R42 の応答に、retry-after: 20 が付いていました。」左に応答の記録が出る。
// 1 「最も適切な送り直し方は、どれでしょうか。」選択肢 A・B・C が順に出る。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { ChoiceCards } from "./lib/quiz";
import { items, Problem } from "./lib/problem";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.6, 2.2]);
  return (
    <Stage>
      <Problem show={progress(at(0), 0, 0.45)} time={time} />
      <ChoiceCards items={items} amounts={[0, 1, 2].map((i) => progress(at(1), i * 0.55, 0.4))} />
    </Stage>
  );
}
