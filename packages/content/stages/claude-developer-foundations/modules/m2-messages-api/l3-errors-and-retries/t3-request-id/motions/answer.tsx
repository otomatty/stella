// 文と動きの対応 (問題の場面を引き継ぐ)
// 0 「答えは A です。」A に緑の○。
// 1 「request ID は、リクエストごとに違うので、1 回を特定できます。」ログの枠をピンクで囲む。
// 2 「B は、回数が分かっても、どのリクエストか分かりません。」B に赤の✕。
// 3 「C は、同じモデルの呼び出しが多いので、特定できません。」C に赤の✕。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { items, Problem } from "./lib/problem";
import { ChoiceCards } from "./lib/quiz";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [0.8, 3.2, 3.0, 3.2]);
  return (
    <Stage>
      <Problem time={time} frame={progress(at(1), 0.3, 0.4)} />
      <ChoiceCards
        items={items}
        marks={[progress(at(0), 0, 0.4), progress(at(2), 0.3, 0.4), progress(at(3), 0.3, 0.4)]}
        dim={[0, progress(at(2), 0, 0.4) * (1 - progress(at(3), 0, 0.3)), progress(at(3), 0, 0.4)]}
      />
    </Stage>
  );
}
