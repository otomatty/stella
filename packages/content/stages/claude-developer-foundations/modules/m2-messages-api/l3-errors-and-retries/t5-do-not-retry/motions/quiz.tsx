// 文と動きの対応 (左に送信の記録、右に選択肢)
// 0 「返品の問い合わせに、写真を添えると、送信に失敗しました。」左に記録の枠が出る。
// 1 「12 枚では 413、必要な 2 枚では 200 でした。」1 行目、2 行目の順に明るくする。
// 2 「必要な写真を残して、最も直接対処する変更は、どれでしょうか。」選択肢 A・B・C が順に出る。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { items, Problem } from "./lib/problem";
import { ChoiceCards } from "./lib/quiz";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.4, 3.0, 4.0]);
  return (
    <Stage>
      <Problem
        show={progress(at(0), 0, 0.45)}
        time={time}
        lit={[
          { at: beats[1].start, lines: [0] },
          { at: beats[1].start + 1.5, lines: [1] },
        ]}
      />
      <ChoiceCards items={items} amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.55, 0.4))} />
    </Stage>
  );
}
