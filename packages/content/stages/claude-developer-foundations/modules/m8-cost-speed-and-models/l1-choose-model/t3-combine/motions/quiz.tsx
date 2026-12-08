// 文と動きの対応 (問題)
// 0 「返信づくりは、ふだんは Claude Haiku 5.5 で足ります。」A・B・C の 3 択が順に出る。
// 1 「返金の可否のような難しい判断だけが、足りません。」問いの文が上に出る。
// 2 「その判断にだけ強いモデルを使う形は、どれでしょうか。」
//
// 主な矩形 [x, y, 幅, 高さ]: 問いの文 [210,110,1500,80]、選択肢 [200,270,1520,160]〜[200,690,1520,160]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, ChoiceList, colors, progress, Stage, useBeats } from "./lib/kit";
import { choices } from "./lib/choices";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 3.4, 3.2]);
  return (
    <Stage>
      <Appear x={960} y={190} amount={progress(at(1), 0, 0.45)}>
        <text textAnchor="middle" fontSize={44} fontWeight={700} fill={colors.ink}>
          難しい判断だけ強いモデルを使う形は？
        </text>
      </Appear>
      <ChoiceList
        choices={choices}
        answer={2}
        amounts={[0, 1, 2].map((i) => progress(at(0), 0.4 + i * 0.8, 0.45))}
      />
    </Stage>
  );
}
