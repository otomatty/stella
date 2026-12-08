// 文と動きの対応 (問題の場面を引き継ぐ)
// 0 「答えは B です。」B に緑の○。
// 1 「残りの件数が 1 なので、次の送信を遅らせます。」2 行目を明るくし、ピンクの枠で囲む。
// 2 「A は、トークンに余裕があっても、件数が先に尽きるからです。」A に赤の✕。
// 3 「C は、出力を減らしても、リクエストの件数は変わりません。」C に赤の✕。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { items, Problem } from "./lib/problem";
import { ChoiceCards } from "./lib/quiz";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [0.8, 3.0, 3.4, 3.4]);
  return (
    <Stage>
      <Problem
        time={time}
        lit={[{ at: beats[1].start, lines: [1] }]}
        frame={progress(at(1), 0.3, 0.4)}
      />
      <ChoiceCards
        items={items}
        answer={1}
        marks={[progress(at(2), 0.3, 0.4), progress(at(0), 0, 0.4), progress(at(3), 0.3, 0.4)]}
        dim={[progress(at(2), 0, 0.4) * (1 - progress(at(3), 0, 0.3)), 0, progress(at(3), 0, 0.4)]}
      />
    </Stage>
  );
}
