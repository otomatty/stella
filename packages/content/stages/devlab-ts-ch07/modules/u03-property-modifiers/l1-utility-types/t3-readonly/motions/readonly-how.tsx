// 文と動きの対応 (左にコード、右に型の札)。動画の文は 4 つで、4 つ目 (term) は beats に入らない。
// 0 「コードでは、貸出カードの型は LoanCard です。」1 行目を明るくし、LoanCard に下線 (黒)。LoanCard の札 (title: string・days: number) を出す。
// 1 「引数の型を、LoanCard を Readonly で包みます。」3 行目が card: Readonly<LoanCard> に替わり、紫の下線。
//   紫の札 card (title: string・days: number) が出て、二つの枠の右上にピンクの錠が付く。
// 2 「card の days に代入すると、コンパイルエラーになります。」4 行目を明るくし、card.days に下線。
//   札の days の枠がピンクの輪になり、下に帯 `card.days = 21` とピンクの「コンパイルエラー」が出る。4 行目の右端に赤い ✕。
// (term) 「Readonly は、すべての項目を書き換えられない型にします。」画面が暗くなり用語だけが出る。動きなし。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,200,976,368])
// 0: LoanCard の札 [1044,170,832,190]。
// 1: 0 に card の札 [1044,400,832,190]、錠 [1426,460,44,44]・[1826,460,44,44]。
// 2: 輪 [1460,452,396,126]、帯 [1044,630,832,120]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  baseLines,
  Canvas,
  CardFrame,
  ink,
  LoanCode,
  Lock,
  Mono,
  pink,
  readonlyHead,
  Slot,
  slotNames,
  slotX,
  useMotionTime,
  violet,
  white,
} from "./readonly-parts";

const types = ["string", "number"] as const;

export default function ReadonlyHow({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 1.2, 1.4]);
  const plan = progress(0);
  const wrapped = progress(1, 0.2, 0.7);
  const lock = progress(1, 0.9, 1.3);
  const error = progress(2, 0.3, 0.8);
  return (
    <Canvas>
      <LoanCode
        lines={baseLines}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [3] },
        ]}
        underlines={[
          { line: 0, text: "LoanCard", color: ink, from: beats[0].start, to: beats[1].start },
          {
            line: 2,
            text: "Readonly<LoanCard>",
            color: violet,
            from: beats[1].start,
            to: beats[2].start,
          },
          { line: 3, text: "card.days", color: pink, from: beats[2].start },
        ]}
        swaps={[{ line: 2, to: readonlyHead, at: beats[1].start }]}
      />
      <g opacity={error}>
        <text
          x={950}
          y={200 + 28 + 3 * 39 + 19}
          fontSize={34}
          fontWeight={700}
          fill={pink}
          dominantBaseline="central"
        >
          ✕
        </text>
      </g>
      <CardFrame y={170} color={ink} name="LoanCard" opacity={plan} />
      {slotNames.map((name, index) => (
        <Slot key={name} index={index} y={170} name={name} value={types[index]} opacity={plan} />
      ))}
      <CardFrame y={400} color={violet} name="card" tail=": Readonly<LoanCard>" opacity={wrapped} />
      {slotNames.map((name, index) => (
        <Slot key={name} index={index} y={400} name={name} value={types[index]} opacity={wrapped} />
      ))}
      {slotNames.map((name, index) => (
        <Lock key={name} index={index} y={400} progress={lock} />
      ))}
      <rect
        x={slotX(1) - 8}
        y={400 + 52}
        width={396}
        height={126}
        rx={22}
        fill="none"
        stroke={pink}
        strokeWidth={6}
        opacity={error}
      />
      <g opacity={error}>
        <rect
          x={1044}
          y={630}
          width={832}
          height={120}
          rx={24}
          fill={white}
          stroke={pink}
          strokeWidth={4}
        />
        <Mono x={1076} y={690} size={34}>
          card.days = 21
        </Mono>
        <text
          x={1840}
          y={690}
          fontSize={38}
          fontWeight={700}
          fill={pink}
          textAnchor="end"
          dominantBaseline="central"
        >
          コンパイルエラー
        </text>
      </g>
    </Canvas>
  );
}
