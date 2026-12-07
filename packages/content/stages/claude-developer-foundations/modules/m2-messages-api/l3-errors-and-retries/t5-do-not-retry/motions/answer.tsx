// 文と動きの対応 (問題の場面を引き継ぐ)
// 0 「答えは A です。」A に緑の○。
// 1 「2 枚に絞ると、リクエスト全体が 6 MB に減ります。」2 行目を明るくし、ピンクの枠で囲む。
// 2 「B は、待っても、リクエストの大きさは変わりません。」B に赤の✕。
// 3 「C は、出力の上限なので、送る写真の大きさには関係しません。」C に赤の✕。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { items, Problem } from "./lib/problem";
import { ChoiceCards } from "./lib/quiz";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [0.8, 3.0, 3.0, 3.8]);
  return (
    <Stage>
      <Problem
        time={time}
        lit={[{ at: beats[1].start, lines: [1] }]}
        frame={progress(at(1), 0.3, 0.4)}
      />
      <ChoiceCards
        items={items}
        marks={[progress(at(0), 0, 0.4), progress(at(2), 0.3, 0.4), progress(at(3), 0.3, 0.4)]}
        dim={[0, progress(at(2), 0, 0.4) * (1 - progress(at(3), 0, 0.3)), progress(at(3), 0, 0.4)]}
      />
    </Stage>
  );
}
