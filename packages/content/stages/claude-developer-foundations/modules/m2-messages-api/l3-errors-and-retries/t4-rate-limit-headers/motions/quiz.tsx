// 文と動きの対応 (左にヘッダーの記録、右に選択肢)
// 0 「夜間の処理で、直近の応答のヘッダーを確認しました。」左にヘッダーの枠が出る。
// 1 「残りは、リクエストが 1 件、トークンが 18000 です。」3 行を順に明るくする。
// 2 「最も適切な判断は、どれでしょうか。」選択肢 A・B・C が順に出る。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { items, Problem } from "./lib/problem";
import { ChoiceCards } from "./lib/quiz";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.0, 3.4, 2.0]);
  return (
    <Stage>
      <Problem show={progress(at(0), 0, 0.45)} time={time} />
      <ChoiceCards items={items} amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.55, 0.4))} />
    </Stage>
  );
}
