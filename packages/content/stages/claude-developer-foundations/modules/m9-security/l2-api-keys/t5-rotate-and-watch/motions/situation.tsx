// 文と動きの対応 (時間の矢印の上に、同じキーを置き続けた様子を出す)
// 0 「注文サポートの本番キーを、半年前に作りました。」左に琥珀のキーの札と「半年前」の札が出る。
// 1 「それ以来、同じキーを使い続けています。」右の「いま」へ長い矢印が伸び、「同じキーのまま」の文字が出る。
// 2 「もし漏れても、気づけない状態にはしたくありません。」矢印にピンクの枠が出る。
// 3 「キーはどう入れ替え、どう見張ればよいでしょうか。」下にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// キーの札 中心 [420,420]、矢印 [560,480,1000,10]、「いま」の札 中心 [1700,480]
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Arr,
  Chip,
  colors,
  KeyTag,
  Label,
  progress,
  QuestionMark,
  Ring,
  Stage,
  useBeats,
} from "./lib/kit";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 2.6, 3.2, 3.0]);
  return (
    <Stage>
      <KeyTag x={420} y={420} color={colors.amber} font={34} amount={progress(at(0), 0, 0.4)} />
      <Chip
        x={420}
        y={540}
        text="半年前"
        color={colors.muted}
        font={30}
        amount={progress(at(0), 0.4, 0.4)}
      />
      <Arr
        x1={620}
        y1={420}
        x2={1580}
        y2={420}
        color={colors.amber}
        amount={progress(at(1), 0, 0.8)}
      />
      <Label
        x={1100}
        y={370}
        text="同じキーのまま"
        font={32}
        color={colors.amber}
        amount={progress(at(1), 0.5, 0.4)}
      />
      <Chip
        x={1720}
        y={420}
        text="いま"
        color={colors.ink}
        solid
        font={34}
        amount={progress(at(1), 0.7, 0.3)}
      />
      <Ring x={1100} y={420} w={1000} h={130} r={30} amount={progress(at(2), 0, 0.5)} />
      <QuestionMark x={1100} y={680} size={150} amount={progress(at(3), 0, 0.4)} />
    </Stage>
  );
}
