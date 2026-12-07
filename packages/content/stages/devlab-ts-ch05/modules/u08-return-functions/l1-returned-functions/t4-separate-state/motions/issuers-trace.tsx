// 文と動きの対応 (左にコード、右に図と結果)
// 0 「発行前は、東も西も番号が 10 です。」1・2 行目を明るくし、2 つの箱「10」を一度ピンクの枠で囲む。
// 1 「一度目は、東の番号が 11 に変わります。」3 行目を書き入れて明るくし、上の箱を 11 にする。表示 east() に 11。
// 2 「二度目は、東の番号が 12 に変わります。」4 行目を書き入れて明るくし、上の箱を 12 にする。表示 east() に 12。
// 3 「西の最初の呼び出しは 10 から始まります。」5 行目を書き入れて明るくし、下の箱「10」をピンクの枠で囲む。
// 4 「西の番号だけが 11 に変わります。」5 行目のまま、下の箱を 11 にする。上の箱は 12 のまま。
// 5 「西の最初の席番号として 11 が返ります。」5 行目のまま、表示 west() に 11。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,330,976,281]、1 行 45px)
// 0: 上下の枠と箱 [1064,168,250,184]・[1064,478,250,184]、ピンクの枠 [1056,160,266,200]・[1056,470,266,200]。表示の欄 3 つ [1040,770,260,160] ほか。
// 1: 上の箱は 11。表示の 1 つ目に札 [1106,842,128,72]「11」。
// 2: 上の箱は 12。表示の 2 つ目に札 [1396,842,128,72]「12」。
// 3: 下の箱「10」にピンクの枠 [1056,470,266,200]。
// 4: 下の箱は 11。
// 5: 表示の 3 つ目に札 [1686,842,128,72]「11」。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  DisplayRow,
  IssuersCanvas,
  IssuersDiagram,
  useMotionTime,
  westLine,
} from "./issuers-parts";

const lines = [
  "const east = makeSeatIssuer();",
  westLine,
  "console.log(east());",
  "console.log(east());",
  "console.log(west());",
];

export default function IssuersTrace({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.0, 1.3, 1.3, 0.8, 0.9, 0.6]);
  const upper = progress(1, 0, 0.4);
  const upperTwo = progress(2, 0, 0.4);
  const upperFrom = upperTwo > 0 ? 11 : 10;
  const first = progress(0, 0.3, 0.7) * (1 - progress(1, 0, 0.2));
  const lowerFocus = progress(3, 0, 0.4) * (1 - progress(4, 0, 0.2));
  const swap = (line: number, beat: number) => ({
    line,
    at: beats[beat].start,
    to: lines[line],
  });
  const settled = {
    frame: 1,
    tag: 1,
    box: 1,
    fn: 1,
    link: 1,
  };
  return (
    <IssuersCanvas>
      <CodePane
        x={24}
        y={330}
        width={976}
        lines={lines.map((line, i) => (i >= 2 ? "" : line))}
        time={time}
        lit={[
          { at: -0.3, lines: [0, 1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [4] },
        ]}
        swaps={[swap(2, 1), swap(3, 2), swap(4, 3)]}
      />
      <IssuersDiagram
        east={{
          ...settled,
          from: upperFrom,
          to: upperFrom + 1,
          change: upperFrom === 10 ? upper : upperTwo,
          focus: first,
        }}
        west={{
          ...settled,
          from: 10,
          to: 11,
          change: progress(4, 0, 0.4),
          focus: Math.max(first, lowerFocus),
        }}
      />
      <DisplayRow
        values={[11, 12, 11]}
        reveal={[progress(1, 0.5, 0.85), progress(2, 0.5, 0.85), progress(5, 0, 0.4)]}
      />
    </IssuersCanvas>
  );
}
