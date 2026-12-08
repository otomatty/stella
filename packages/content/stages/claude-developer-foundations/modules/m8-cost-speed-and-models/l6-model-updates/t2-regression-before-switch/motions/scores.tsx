// 文と動きの対応 (場面 → やりたいこと → 問い。結果の札 2 枚で見せる)
// 0 「注文サポートには、注文票を読み取る処理があります。」注文票の絵と「注文票の読み取り」。
// 1 「評価のセットで試すと、現行のモデルは100件中92件に正解しました。」青い ID の札と 92 / 100 の札。
// 2 「候補のモデルは、95件に正解しました。」紫の ID の札と 95 / 100 の札。
// 3 「この結果を見て、候補のモデルに替えたいと思います。」2 枚の札の間に矢印。
// 4 「替える前に、何を確かめればよいでしょうか。」矢印の上に疑問の印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Arrow,
  Card,
  colors,
  IdChip,
  Label,
  NEW_ID,
  OLD_ID,
  QuestionMark,
  SlipIcon,
} from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

function Score({
  x,
  value,
  fill,
  amount,
}: {
  x: number;
  value: string;
  fill: string;
  amount: number;
}) {
  return (
    <g opacity={amount}>
      <text x={x} y={655} textAnchor="middle">
        <tspan fontSize={150} fontWeight={700} fill={fill}>
          {value}
        </tspan>
        <tspan fontSize={56} fill={colors.mute}>
          {" / 100"}
        </tspan>
      </text>
      <Label x={x} y={730} size={30} fill={colors.mute} anchor="middle">
        正解した件数
      </Label>
    </g>
  );
}

export default function Scores({ beats }: MotionProps) {
  const at = useBeats(beats);
  const slip = progress(at(0), 0, 0.5);
  const current = progress(at(1), 0, 0.5);
  const candidate = progress(at(2), 0, 0.5);
  return (
    <Stage>
      <SlipIcon x={960} y={190} amount={slip} />
      <Label x={960} y={330} size={36} anchor="middle" opacity={slip}>
        注文票の読み取り
      </Label>
      <Card x={160} y={400} w={720} h={360} amount={current} />
      <IdChip text={OLD_ID} x={520} y={470} fill={colors.old} amount={current} />
      <Score x={520} value="92" fill={colors.old} amount={current} />
      <Card x={1040} y={400} w={720} h={360} amount={candidate} />
      <IdChip text={NEW_ID} x={1400} y={470} fill={colors.next} amount={candidate} />
      <Score x={1400} value="95" fill={colors.next} amount={candidate} />
      <Arrow x1={900} x2={1020} y={600} amount={progress(at(3), 0.1, 0.5)} />
      <QuestionMark x={960} y={500} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
