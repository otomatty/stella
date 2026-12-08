// 文と動きの対応 (問題)
// 0 「運用ログの 3 件の記録を、見直します。」A・B・C の 3 件が順に出る。
// 1 「送り直しでは直らず、max_tokens の見直しが要る記録は、どれでしょうか。」上に問いの文。
//
// 主な矩形 [x, y, 幅, 高さ]: 問いの文 [210,150,1500,80]、記録 3 件 [210,305,1500,150]〜[210,685,1500,150]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors } from "./lib/parts";
import { RecordChoices } from "./lib/records";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 1.2]);
  return (
    <Stage>
      <Appear x={960} y={190} amount={progress(at(1), 0, 0.45)}>
        <text textAnchor="middle" fontSize={44} fontWeight={700} fill={colors.ink}>
          送り直しでは直らず、max_tokens を見直す記録は？
        </text>
      </Appear>
      <RecordChoices amounts={[0, 1, 2].map((i) => progress(at(0), 0.2 + i * 0.6, 0.45))} />
    </Stage>
  );
}
