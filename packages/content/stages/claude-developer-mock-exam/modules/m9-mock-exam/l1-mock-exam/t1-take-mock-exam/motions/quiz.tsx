// 文と動きの対応 (問題)
// 0 「設問 31 を間違えたあとの、復習の進め方を選びます。」3 択が順に出る。
// 1 「設問 31 の復習として、最も適切な進め方は、どれでしょうか。」上に問いの文。
//
// 主な矩形 [x, y, 幅, 高さ]: 問いの文 [210,150,1500,80]、選択肢 3 件 [210,325,1500,150]〜[210,705,1500,150]。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, ReviewChoices } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 3.0]);
  return (
    <Stage>
      <Appear x={960} y={190} amount={progress(at(1), 0, 0.45)}>
        <text textAnchor="middle" fontSize={44} fontWeight={700} fill={colors.ink}>
          設問 31 を間違えたあとの、復習の進め方は？
        </text>
      </Appear>
      <ReviewChoices amounts={[0, 1, 2].map((i) => progress(at(0), 0.2 + i * 0.6, 0.45))} />
    </Stage>
  );
}
