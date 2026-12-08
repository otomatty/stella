// 文と動きの対応 (問題)
// 0 「先ほどの問題で、A を選ぶ根拠を考えます。」ア・イ・ウが順に出る。
// 1 「A を選ぶ根拠として、最も適切なものは、どれでしょうか。」上に問いの文。
//
// 主な矩形 [x, y, 幅, 高さ]: 問いの文 [210,150,1500,80]、選択肢の行 [160,..,1600,140]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { basisOptions, colors, Rows } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 2.2]);
  return (
    <Stage>
      <Appear x={960} y={200} amount={progress(at(1), 0, 0.45)}>
        <text textAnchor="middle" fontSize={44} fontWeight={700} fill={colors.ink}>
          A を選ぶ根拠として、最も適切なのは？
        </text>
      </Appear>
      <Rows
        items={basisOptions}
        y0={420}
        step={190}
        font={34}
        amounts={[0, 1, 2].map((i) => progress(at(0), 0.2 + i * 0.6, 0.45))}
      />
    </Stage>
  );
}
