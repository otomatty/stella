// 文と動きの対応 (同じケースを現行と候補で並べる表。1 文で動かすのは 1 か所)
// 0 「同じ評価のセットを、現行と候補で回します。」表の見出しと、5 つのケースの名前。
// 1 「現行が通したケースを、候補も通しているかを見ます。」現行の列に○と✕。その列をピンクの枠で囲む。
// 2 「候補の結果も、同じ表に並べます。」候補の列に○と✕。その列を囲む。
// 3 「印刷の注文票は、通ったケースが減っていません。」上 2 行を囲む。
// 4 「手書きの注文票で、現行が通したケースを候補が落としました。」下 3 行を囲む。
// 5 「全体の正解は増えていても、落ちたケースがあります。」右に「全体の正解 92 → 95」「落ちたケース 3 件」の札。札を囲む。
// (term) 「以前通ったケースが、いまも通るかを見る評価を、回帰評価と呼びます。」(部品の beats には入らない)
// 6 「落ちたケースは、何かが壊れた合図です。」候補の✕ 3 つの列を囲む。
// 7 「直してから、同じ評価のセットで測り直します。」札の下に「測り直し」の札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, colors, Cross, Focus, Label, Pass } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const ROWS = [
  { name: "注文票 03", kind: "印刷", marks: [true, true] },
  { name: "注文票 14", kind: "印刷", marks: [false, true] },
  { name: "注文票 27", kind: "手書き", marks: [true, false] },
  { name: "注文票 31", kind: "手書き", marks: [true, false] },
  { name: "注文票 38", kind: "手書き", marks: [true, false] },
];
const COL = [900, 1130];
const rowY = (i: number) => 270 + i * 120;

export default function Compare({ beats }: MotionProps) {
  const at = useBeats(beats);
  const focus = (i: number) => progress(at(i), 0.3, 0.3) * (1 - progress(at(i + 1), 0, 0.2));
  const table = progress(at(0), 0, 0.5);
  const marks = [progress(at(1), 0, 0.5), progress(at(2), 0, 0.5)];
  const summary = progress(at(5), 0, 0.5);
  return (
    <Stage>
      <g opacity={table}>
        <Label x={140} y={172} size={28} fill={colors.mute}>
          ケース
        </Label>
        <Label x={COL[0]} y={174} size={38} weight={700} fill={colors.old} anchor="middle">
          現行
        </Label>
        <Label x={COL[1]} y={174} size={38} weight={700} fill={colors.next} anchor="middle">
          候補
        </Label>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M 110 ${210 + i * 120} H 1270`} stroke={colors.gray} strokeWidth={4} />
        ))}
        {ROWS.map((row, i) => (
          <g key={row.name}>
            <Label x={140} y={rowY(i) + 12} size={34}>
              {row.name}
            </Label>
            <Label x={420} y={rowY(i) + 10} size={28} fill={colors.mute}>
              {row.kind}
            </Label>
          </g>
        ))}
      </g>
      {ROWS.map((row, i) =>
        row.marks.map((ok, c) =>
          ok ? (
            <Pass key={`${row.name}-${COL[c]}`} x={COL[c]} y={rowY(i)} amount={marks[c]} />
          ) : (
            <Cross key={`${row.name}-${COL[c]}`} x={COL[c]} y={rowY(i)} amount={marks[c]} />
          ),
        ),
      )}
      <Focus x={830} y={210} width={140} height={600} amount={focus(1)} />
      <Focus x={1060} y={210} width={140} height={600} amount={focus(2)} />
      <Focus x={110} y={210} width={1160} height={240} amount={focus(3)} radius={18} />
      <Focus x={110} y={450} width={1160} height={360} amount={focus(4)} radius={18} />
      <Card x={1380} y={210} w={480} h={420} amount={summary}>
        <Label x={1420} y={272} size={28} fill={colors.mute}>
          全体の正解
        </Label>
        <text x={1420} y={356} fontSize={68} fontWeight={700}>
          <tspan fill={colors.old}>92</tspan>
          <tspan fill={colors.mute}> → </tspan>
          <tspan fill={colors.next}>95</tspan>
        </text>
        <Label x={1420} y={460} size={28} fill={colors.mute}>
          落ちたケース
        </Label>
        <text x={1420} y={570} fontSize={96} fontWeight={700} fill={colors.accent}>
          3<tspan fontSize={44}> 件</tspan>
        </text>
      </Card>
      <Focus x={1380} y={210} width={480} height={420} amount={focus(5)} radius={24} />
      <Focus x={1060} y={450} width={140} height={360} amount={focus(6)} />
      <Appear x={1620} y={745} amount={progress(at(7), 0, 0.5)}>
        <rect x={-240} y={-45} width={480} height={90} rx={16} fill={colors.soft} />
        <text y={12} textAnchor="middle" fontSize={34} fontWeight={600} fill={colors.ink}>
          直して測り直し
        </text>
      </Appear>
    </Stage>
  );
}
