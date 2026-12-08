// 文と動きの対応 (計測表。1 文で動かすのは 1 か所)
// 0 「品質を確かめたら、応答時間と費用も同じケースで記録します。」表の見出しと 3 つの行。値はまだ空 (「—」)。
// 1 「費用は、仕事 1 件を終える費用で比べます。」「仕事 1 件の費用」の行を囲む。
// 2 「入力のトークン数は、候補の ID で数え直します。」「入力のトークン」の行を囲む。
// 3 「同じ注文で、現行は2100、候補は2480でした。」2 つの値が入る。
// 4 「新しいモデルでは、同じ文章でもトークン数が増えることがあります。」候補の値を囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Focus, Label, MONO } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const COL = [1000, 1400];
const rowY = (i: number) => 270 + i * 110;

export default function Measure({ beats }: MotionProps) {
  const at = useBeats(beats);
  const focus = (i: number) => progress(at(i), 0.3, 0.3) * (1 - progress(at(i + 1), 0, 0.2));
  const table = progress(at(0), 0, 0.5);
  const counts = progress(at(3), 0, 0.5);
  const dash = (row: number, col: number, fade: number) => (
    <Label
      x={COL[col]}
      y={rowY(row) + 14}
      size={40}
      fill={colors.gray}
      anchor="middle"
      opacity={table * (1 - fade)}
    >
      —
    </Label>
  );
  return (
    <Stage>
      <g opacity={table}>
        <Label x={COL[0]} y={174} size={38} weight={700} fill={colors.old} anchor="middle">
          現行
        </Label>
        <Label x={COL[1]} y={174} size={38} weight={700} fill={colors.next} anchor="middle">
          候補
        </Label>
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M 110 ${215 + i * 110} H 1710`} stroke={colors.gray} strokeWidth={4} />
        ))}
        <Label x={140} y={rowY(0) + 12} size={34}>
          応答時間
        </Label>
        <Label x={140} y={rowY(1) + 12} size={34}>
          仕事 1 件の費用
        </Label>
        <Label x={140} y={rowY(2) + 12} size={34}>
          入力のトークン
        </Label>
      </g>
      {dash(0, 0, 0)}
      {dash(0, 1, 0)}
      {dash(1, 0, 0)}
      {dash(1, 1, 0)}
      {dash(2, 0, counts)}
      {dash(2, 1, counts)}
      <Appear x={COL[0]} y={rowY(2)} amount={counts}>
        <text
          y={16}
          textAnchor="middle"
          fontSize={52}
          fontWeight={700}
          fill={colors.old}
          fontFamily={MONO}
        >
          2,100
        </text>
      </Appear>
      <Appear x={COL[1]} y={rowY(2)} amount={counts}>
        <text
          y={16}
          textAnchor="middle"
          fontSize={52}
          fontWeight={700}
          fill={colors.next}
          fontFamily={MONO}
        >
          2,480
        </text>
      </Appear>
      <Focus x={110} y={325} width={1600} height={110} amount={focus(1)} radius={18} />
      <Focus x={110} y={435} width={1600} height={110} amount={focus(2)} radius={18} />
      <Focus x={1280} y={450} width={240} height={80} amount={focus(4)} />
    </Stage>
  );
}
