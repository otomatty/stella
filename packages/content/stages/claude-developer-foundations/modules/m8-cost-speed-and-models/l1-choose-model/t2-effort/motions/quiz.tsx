// 文と動きの対応 (問題)
// 0 「返信の下書きを、Claude Haiku 5.5 で動かしています。」A・B・C の 3 択が順に出る。
// 1 「effort は省略していて、費用をもう少し下げたいです。」問いの文が上に出る。
// 2 「評価で試す設定は、どれでしょうか。」
//
// 主な矩形 [x, y, 幅, 高さ]: 問いの文 [210,110,1500,80]、選択肢 [200,270,1520,160]〜[200,690,1520,160]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, ChoiceList, colors, progress, Stage, useBeats } from "./lib/kit";
import { choices } from "./lib/choices";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.6, 2.2]);
  return (
    <Stage>
      <Appear x={960} y={190} amount={progress(at(1), 0, 0.45)}>
        <text textAnchor="middle" fontSize={44} fontWeight={700} fill={colors.ink}>
          費用をもう少し下げる。評価で試す設定は？
        </text>
      </Appear>
      <ChoiceList
        choices={choices}
        answer={1}
        amounts={[0, 1, 2].map((i) => progress(at(0), 0.4 + i * 0.8, 0.45))}
      />
    </Stage>
  );
}
