// 文と動きの対応 (条件を拾う)
// 0 「問題文を、そのまま読みます。」問題文のカードと A・B・C が出る。
// 1 「まず、選び方を決める言葉を探します。」カードの全体に枠 (弱い強調はなし、文だけ)。
// 2 「お客さんが返事を待っています、という言葉があります。」1 行目の言葉が青になる。
// 3 「出始めるまで待たせたくない、という言葉もあります。」2 行目の言葉が青になる。
// 4 「この 2 つが、場面の条件です。」2 行に「場面の条件」の札。
//
// 主な矩形 [x, y, 幅, 高さ]: 問題文 [160,110,1600,270]、選択肢の行 [160,370..,1600,140]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { ProblemCard, problemOptions, Rows } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Read({ beats }: MotionProps) {
  const at = useBeats(beats, [1.2, 1.2, 1.8, 1.8, 1.8]);
  return (
    <Stage>
      <ProblemCard
        amount={progress(at(0), 0, 0.5)}
        hl={[progress(at(2), 0, 0.4), progress(at(3), 0, 0.4)]}
        frame={[
          progress(at(2), 0, 0.3) * (1 - progress(at(3), 0, 0.2)),
          progress(at(3), 0, 0.3) * (1 - progress(at(4), 0, 0.2)),
        ]}
        tags={progress(at(4), 0.2, 0.4)}
      />
      <Rows
        items={problemOptions}
        y0={480}
        step={170}
        amounts={[0, 1, 2].map((i) => progress(at(0), 0.4 + i * 0.3, 0.4))}
      />
    </Stage>
  );
}
