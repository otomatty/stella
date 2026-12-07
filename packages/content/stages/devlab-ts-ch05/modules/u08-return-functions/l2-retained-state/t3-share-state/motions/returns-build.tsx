// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、二つの操作を一つの関数の中に作ります。」1 行目を明るくし、「openReturns の中」の枠を出す。
// 1 「未返却数は pending 一つに持ちます。」2 行目の pending に青の下線。青の箱「4」を出す。
// 2 「markReturned は pending を一つ減らします。」4 行目の markReturned に紫の下線。紫の関数と箱への線を出す。
// 3 「pendingCount は同じ pending を読みます。」5 行目の pendingCount に紫の下線。紫の関数と同じ箱への線を出す。
// 4 「二つの関数を一つのオブジェクトにまとめて返します。」3〜6 行目を明るくし、2 つの関数を囲む。
// 5 「呼び出し側では、そのオブジェクトを desk に入れます。」8 行目を明るくし、枠の外に desk の札を出す。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,416]、1 行 45px)
// 0: 枠 [1044,188,832,360]。
// 1: 0 に箱 [1080,290,270,172] を追加。
// 2: 1 に markReturned [1520,250,320,90] と線を追加。
// 3: 2 に pendingCount [1520,410,320,90] と線を追加。
// 4: 3 に囲み [1500,226,360,298] を追加。
// 5: 4 に desk の札 [1565,620,240,96] を追加。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  definitionLines,
  ReturnsCanvas,
  ReturnsCode,
  ReturnsDiagram,
  useMotionTime,
  violet,
} from "./returns-parts";

export default function ReturnsBuild({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.5, 0.5, 0.6, 0.6, 0.6, 0.5]);
  return (
    <ReturnsCanvas>
      <ReturnsCode
        time={time}
        lines={definitionLines}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [4] },
          { at: beats[3].start, lines: [5] },
          { at: beats[4].start, lines: [3, 4, 5, 6] },
          { at: beats[5].start, lines: [8] },
        ]}
        underlines={[
          { line: 2, text: "pending", color: blue, from: beats[1].start, to: beats[2].start },
          {
            line: 4,
            text: "markReturned",
            color: violet,
            from: beats[2].start,
            to: beats[3].start,
          },
          {
            line: 5,
            text: "pendingCount",
            color: violet,
            from: beats[3].start,
            to: beats[4].start,
          },
        ]}
      />
      <ReturnsDiagram
        frameReveal={progress(0)}
        boxReveal={progress(1)}
        markReveal={progress(2)}
        countReveal={progress(3)}
        groupReveal={progress(4)}
        deskReveal={progress(5)}
      />
    </ReturnsCanvas>
  );
}
