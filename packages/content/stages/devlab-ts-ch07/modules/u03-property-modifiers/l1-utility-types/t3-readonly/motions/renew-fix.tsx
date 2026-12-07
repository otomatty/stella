// 文と動きの対応 (左にコード、右に値の札。前の場面の終わりのコードから始める)
// 0 「書き換えをやめて、新しいカードを返します。」4〜8 行目が return { ...card, days: 21 }; と } と空行と
//   const longer = renew(loan); と console.log(loan.days, longer.days); // => 14 21 に替わり、4 行目を明るくする。青の札 loan (森の本・14) と、点線の新しい札 longer が出る。
// 1 「スプレッド構文で、card の項目を写します。」4 行目の ...card に青の下線。longer の title に「森の本」が入り、
//   loan の title から青の矢印が伸びる。
// 2 「days だけを 21 にします。」4 行目の days: 21 にピンクの下線。longer の days にピンクの 21 が入る。
// 3 「表示すると、元のカードは 14 日のままです。」8 行目を明るくする。loan の札がピンクの輪で囲まれる。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,200,976,368])
// 0: loan の札 [1044,170,832,190]、longer の札 [1044,400,832,190] (days が入るまで点線)。
// 1: longer の title [1068,460,380,110]、矢印 [1240,362,36,36]。
// 2: longer の days [1468,460,380,110] が 21。
// 3: 輪 [1036,162,848,206]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  baseLines,
  blue,
  Canvas,
  CardFrame,
  LoanCode,
  ink,
  Mono,
  pink,
  readonlyHead,
  Slot,
  slotX,
  spreadLine,
  useMotionTime,
} from "./readonly-parts";

const startLines = [baseLines[0], baseLines[1], readonlyHead, ...baseLines.slice(3)];

export default function RenewFix({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.0, 1.2, 1.0, 1.2]);
  const frame = progress(0, 0.2, 0.7);
  const copy = progress(1, 0.2, 0.7);
  const arrow = progress(1, 0, 0.4);
  const days = progress(2, 0.2, 0.7);
  const ring = progress(3, 0.2, 0.6);
  return (
    <Canvas>
      <LoanCode
        lines={startLines}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3] },
          { at: beats[3].start, lines: [7] },
        ]}
        underlines={[
          { line: 3, text: "...card", color: blue, from: beats[1].start, to: beats[2].start },
          { line: 3, text: "days: 21", color: pink, from: beats[2].start, to: beats[3].start },
        ]}
        swaps={[
          { line: 3, to: spreadLine, at: beats[0].start },
          { line: 4, to: "}", at: beats[0].start },
          { line: 5, to: "", at: beats[0].start },
          { line: 6, to: "const longer = renew(loan);", at: beats[0].start },
          { line: 7, to: "console.log(loan.days, longer.days); // => 14 21", at: beats[0].start },
        ]}
      />
      <CardFrame y={170} color={blue} name="loan" glow={ring} />
      <Slot index={0} y={170} name="title" value='"森の本"' valueColor={blue} />
      <Slot index={1} y={170} name="days" value="14" valueColor={blue} />
      <CardFrame y={400} color={ink} name="longer" opacity={frame} dashed={days < 0.5} />
      <Slot index={0} y={400} name="title" opacity={frame} dashed />
      <Slot index={1} y={400} name="days" opacity={frame} dashed />
      <Slot index={0} y={400} name="title" value='"森の本"' valueColor={blue} opacity={copy} />
      <g opacity={days}>
        <Slot index={1} y={400} name="days" />
        <Mono x={slotX(1) + 20} y={400 + 140} size={36} fill={pink}>
          21
        </Mono>
      </g>
      <g
        opacity={arrow}
        fill="none"
        stroke={blue}
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M1258 366 V 392 M1246 380 L1258 394 L1270 380" />
      </g>
    </Canvas>
  );
}
