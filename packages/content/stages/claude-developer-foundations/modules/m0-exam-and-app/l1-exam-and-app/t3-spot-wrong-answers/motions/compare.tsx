// 文と動きの対応 (四つの対応を同じ雨の日に当てる)
// 0 「四つの対応を、同じ雨の日に当てはめて確かめます。」表の見出しと 4 つの対応。
// 1 「床を拭く回数を増やしても、雨はまた入ります。」1 行目: 水 ✕、開け閉め ○、型「症状を減らすだけ」。
// 2 「入口に注意書きを足しても、すき間は残ります。」2 行目: 水 ✕、開け閉め ○、型「原因から離れた場所」。
// 3 「窓をふさぐと、水は入りませんが、開け閉めできません。」3 行目: 水 ○、開け閉め ✕、型「機能を失う」。
// 4 「傷んだ部品を交換すれば、水も止まり、開け閉めも保てます。」4 行目: 両方 ○、型「原因を直す」。
// 5 「誤りの多くは、症状を減らすだけか、原因から離れた場所を直します。」1・2 行目の型をピンクの枠で囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { Chip, colors, Ring, Txt, Verdict } from "./lib/parts";

const rows = [
  {
    name: "床を拭く回数を増やす",
    water: false,
    open: true,
    kind: "症状を減らすだけ",
    color: colors.accent,
  },
  {
    name: "入口に注意書きを足す",
    water: false,
    open: true,
    kind: "原因から離れた場所",
    color: colors.accent,
  },
  {
    name: "窓を開かないようにふさぐ",
    water: true,
    open: false,
    kind: "機能を失う",
    color: colors.mute,
  },
  { name: "傷んだ部品を交換する", water: true, open: true, kind: "原因を直す", color: colors.ok },
];
const Y = (i: number) => 400 + i * 140;

export default function Compare({ beats }: MotionProps) {
  const at = useBeats(beats, [3.8, 3.4, 3.4, 4.2, 4.4, 4.6]);
  return (
    <Stage>
      <Appear x={0} y={0} amount={progress(at(0), 0, 0.5)}>
        <Txt x={1040} y={250} size={34} color={colors.blue}>
          水が入らない
        </Txt>
        <Txt x={1290} y={250} size={34} color={colors.violet}>
          開け閉めできる
        </Txt>
        <Txt x={1640} y={250} size={34} color={colors.mute}>
          型
        </Txt>
      </Appear>
      {rows.map((row, i) => {
        const shown = progress(at(i + 1), 0, 0.4);
        return (
          <g key={row.name}>
            <Appear x={0} y={0} amount={progress(at(0), 0.4 + i * 0.3, 0.4)}>
              <rect x={120} y={Y(i) - 55} width={760} height={110} rx={18} fill={colors.soft} />
              <Txt x={160} y={Y(i) + 14} size={40} anchor="start">
                {row.name}
              </Txt>
            </Appear>
            <Verdict x={1040} y={Y(i)} ok={row.water} amount={shown} />
            <Verdict x={1290} y={Y(i)} ok={row.open} amount={progress(at(i + 1), 0.5, 0.4)} />
            <Chip
              x={1640}
              y={Y(i)}
              text={row.kind}
              font={30}
              color={row.color}
              amount={progress(at(i + 1), 0.9, 0.4)}
            />
          </g>
        );
      })}
      <Ring x={1640} y={(Y(0) + Y(1)) / 2} w={400} h={200} amount={progress(at(5), 0, 0.3)} />
    </Stage>
  );
}
