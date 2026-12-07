// 文と動きの対応 (左にコード、右に図)。
// 0 「コードでは、会員の名前ごとの回数は、loans です。」1〜3 行目を明るくし、loans に青の下線。
//   青い札 loans (y 170) が出る。枠は Aki の 3 と、破線の「どの名前でも」。
// 1 「キーの型は string、値の型は number です。」1 行目を明るくし、Record<string, number> に青の下線。
//   青い札 Record<string, number> (y 400) が出る。枠は「キー string」と「値 number」。
// 2 「インデックスシグネチャで書いても、同じ意味の型です。」4〜6 行目を明るくし、{ [name: string]: number } に紫の下線。
//   紫の札 (y 630) が、同じ二つの枠で出る。
// 3 「どちらも、キーの名前を決めていません。」1 行目と 4 行目の string に下線。二つの札の「キー」の枠がピンクで囲まれる。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,180,976,…])
// 0: loans の札 [1044,170,832,190]、Aki の枠 [1068,230,384,110]、破線の枠 [1464,230,384,110]。
// 1: 0 に Record の札 [1044,400,832,190]。
// 2: 1 に紫の札 [1044,630,832,190]。
// 3: 2 に囲み [1068,460,384,110]・[1068,690,384,110]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Canvas, CardFrame, LoanCode, Slot, blue, pink, useMotionTime, violet } from "./loan-parts";

const lines = [
  "const loans: Record<string, number> = {",
  "  Aki: 3,",
  "};",
  "const same: { [name: string]: number } = {",
  "  Aki: 3,",
  "};",
];

export default function SameShape({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 0.8, 1, 0.8]);
  const loans = progress(0);
  const record = progress(1);
  const index = progress(2);
  const hot = progress(3);
  return (
    <Canvas>
      <LoanCode
        lines={lines}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2] },
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [3, 4, 5] },
          { at: beats[3].start, lines: [0, 3] },
        ]}
        underlines={[
          { line: 0, text: "loans", color: blue, from: beats[0].start, to: beats[1].start },
          {
            line: 0,
            text: "Record<string, number>",
            color: blue,
            from: beats[1].start,
            to: beats[2].start,
          },
          {
            line: 3,
            text: "{ [name: string]: number }",
            color: violet,
            from: beats[2].start,
            to: beats[3].start,
          },
          { line: 0, text: "string", color: pink, from: beats[3].start },
          { line: 3, text: "string", color: pink, from: beats[3].start },
        ]}
      />
      <CardFrame y={170} color={blue} name="loans" opacity={loans} />
      <Slot index={0} y={170} name="Aki" value="3" valueColor={blue} opacity={loans} />
      <Slot index={1} y={170} name="ほかの名前" dashed note="どの名前でも" opacity={loans} />
      <CardFrame y={400} color={blue} name="Record<string, number>" opacity={record} />
      <Slot index={0} y={400} name="キー" value="string" opacity={record} hot={hot} />
      <Slot index={1} y={400} name="値" value="number" opacity={record} />
      <CardFrame y={630} color={violet} name="{ [name: string]: number }" opacity={index} />
      <Slot index={0} y={630} name="キー" value="string" opacity={index} hot={hot} />
      <Slot index={1} y={630} name="値" value="number" opacity={index} />
    </Canvas>
  );
}
