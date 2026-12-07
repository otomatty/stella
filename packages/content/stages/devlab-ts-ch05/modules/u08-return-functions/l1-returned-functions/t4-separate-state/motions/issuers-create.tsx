// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、窓口ごとに外側の関数を呼びます。」8 行目を書き入れて明るくし、east に紫の下線。上の枠と紫の札 east を出す。
// 1 「一度目は東の nextSeat に 10 が入ります。」2 行目を明るくし、nextSeat に青の下線。上の枠に箱「10」・内側の関数・つながりの線を出す。
// 2 「西の発行関数を作るために、もう一度呼びます。」9 行目を書き入れて明るくし、west に紫の下線。下の枠と紫の札 west を出す。
// 3 「二度目は西の nextSeat に 10 が入ります。」2 行目を明るくし、下の枠に箱「10」・内側の関数・つながりの線を出す。
// 4 「東と西は、別々の nextSeat を読みます。」8・9 行目を明るくし、2 つの箱をピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,407]、1 行 39px)
// 0: 上の枠 [1040,100,660,280]、札 east [1730,224,150,72]。
// 1: 0 に箱 [1064,168,250,184]、内側の関数 [1400,200,270,120]、線 2 本を追加。
// 2: 1 に下の枠 [1040,410,660,280]、札 west [1730,534,150,72] を追加。
// 3: 2 に箱 [1064,478,250,184]、内側の関数 [1400,510,270,120]、線 2 本を追加。
// 4: 上下の箱をピンクの枠 [1056,160,266,200]・[1056,470,266,200] で囲む。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  CreateCode,
  IssuersCanvas,
  IssuersDiagram,
  useMotionTime,
  violet,
} from "./issuers-parts";

export default function IssuersCreate({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.9, 1.0, 0.9, 1.0, 0.6]);
  return (
    <IssuersCanvas>
      <CreateCode
        time={time}
        lit={[
          { at: -0.3, lines: [8] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [9] },
          { at: beats[3].start, lines: [2] },
          { at: beats[4].start, lines: [8, 9] },
        ]}
        underlines={[
          { line: 8, text: "east", color: violet, from: beats[0].start, to: beats[1].start },
          { line: 2, text: "nextSeat", color: blue, from: beats[1].start, to: beats[2].start },
          { line: 9, text: "west", color: violet, from: beats[2].start, to: beats[3].start },
        ]}
        swaps={[
          { line: 8, at: beats[0].start },
          { line: 9, at: beats[2].start },
        ]}
      />
      <IssuersDiagram
        east={{
          frame: progress(0, 0, 0.4),
          tag: progress(0, 0.4, 0.8),
          box: progress(1, 0, 0.3),
          fn: progress(1, 0.25, 0.6),
          link: progress(1, 0.55, 0.9),
          focus: progress(4, 0, 0.4),
        }}
        west={{
          frame: progress(2, 0, 0.4),
          tag: progress(2, 0.4, 0.8),
          box: progress(3, 0, 0.3),
          fn: progress(3, 0.25, 0.6),
          link: progress(3, 0.55, 0.9),
          focus: progress(4, 0, 0.4),
        }}
      />
    </IssuersCanvas>
  );
}
