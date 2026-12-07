// 文と動きの対応 (答え)
// 0 「答えは、ア です。」ア に緑の○。
// 1 「ア は、問題文の条件と、A の働きを結び付けています。」ア に「条件と結び付く」の札。
// 2 「イ は、問題文に、費用の条件がありません。」イ に✕と「問題文にない条件」の札。
// 3 「ウ は、場面の条件を読まずに、機能の名前で選んでいます。」ウ に✕と「条件を読んでいない」の札。
//
// 主な矩形 [x, y, 幅, 高さ]: 問いの文 [210,150,1500,80]、選択肢の行 [160,..,1600,140]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { basisOptions, colors, Rows } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1, 2.2, 2.6, 2.6]);
  return (
    <Stage>
      <Appear x={960} y={200} amount={1}>
        <text textAnchor="middle" fontSize={44} fontWeight={700} fill={colors.ink}>
          A を選ぶ根拠として、最も適切なのは？
        </text>
      </Appear>
      <Rows
        items={basisOptions}
        y0={420}
        step={190}
        font={34}
        tagTexts={["条件と結び付く", "問題文にない条件", "条件を読んでいない"]}
        marks={[progress(at(0), 0, 0.4), progress(at(2), 0.3, 0.3), progress(at(3), 0.3, 0.3)]}
        tags={[progress(at(1), 0.2, 0.4), progress(at(2), 0.5, 0.4), progress(at(3), 0.5, 0.4)]}
        frame={[
          progress(at(1), 0, 0.3) * (1 - progress(at(2), 0, 0.2)),
          progress(at(2), 0, 0.3) * (1 - progress(at(3), 0, 0.2)),
          progress(at(3), 0, 0.3),
        ]}
      />
    </Stage>
  );
}
