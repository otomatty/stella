// 文と動きの対応 (答え)
// 0 「答えは A です。」A に緑の ○。
// 1 「写真は image ブロック、PDF は document ブロックです。」A のまま。
// 2 「B は、ブロックの種類がファイルと合わないので、違います。」B に赤の ✕。
// 3 「C は、ブロックを使わず text に書くだけなので、違います。」C に赤の ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseCard, Choices, progress, Stage, useBeats } from "./lib/kit";
import { choices, rows } from "./lib/quiz-data";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.0, 3.4, 3.8, 3.8]);
  return (
    <Stage>
      <CaseCard title="渡す資料" rows={rows} />
      <Choices
        items={choices}
        font={26}
        answer={progress(at(0), 0, 0.4)}
        rejects={[0, progress(at(2), 1.8, 0.4), progress(at(3), 1.8, 0.4)]}
      />
    </Stage>
  );
}
