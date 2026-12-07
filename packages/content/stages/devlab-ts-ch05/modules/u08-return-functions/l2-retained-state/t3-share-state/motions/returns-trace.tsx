// 文と動きの対応 (左にコード、右に図と表示)
// 0 「一回目は、窓口の件数を読む関数を呼びます。」2 行目を書き入れて明るくし、pendingCount を強調する。
// 1 「未返却数の 4 を読みます。」2 行目のまま。pendingCount から箱への線を強調し、表示に 4 を出す。
// 2 「返却を記録する関数を呼びます。」3 行目を書き入れて明るくし、markReturned を強調する。
// 3 「この関数も、同じ pending を使います。」3 行目のまま。markReturned から箱への線と箱を強調する。
// 4 「記録したあとの未返却数は 3 です。」3 行目のまま。箱の値を 4 から 3 に替える。
// 5 「次の確認では、同じ変数から 3 を読みます。」4 行目を書き入れて明るくし、pendingCount から箱への線を強調して、表示に 3 を出す。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,236]、1 行 45px)
// 場面 2 の最後の形 (枠 [1044,188,832,360]、箱 [1080,290,270,172]、2 つの関数、desk の札) から始める。
// 0: pendingCount [1520,410,320,90] を囲む。
// 1: 線 [1360,407,160,60] を強調し、表示 [1080,620,350,260] に 4 を出す。
// 2: markReturned [1520,250,320,90] を囲む。
// 3: 線 [1360,295,160,50] と箱を囲む。
// 4: 箱の値が 3。
// 5: 線を強調し、表示に 3 を追加する。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  callLines,
  ReturnsCanvas,
  ReturnsCode,
  ReturnsDiagram,
  useMotionTime,
} from "./returns-parts";

export default function ReturnsTrace({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.5, 0.5, 0.5, 0.6, 0.85, 0.65]);
  const initial = [callLines[0], "", "", ""];
  return (
    <ReturnsCanvas>
      <ReturnsCode
        time={time}
        lines={initial}
        lit={[
          { at: -0.3, lines: [1] },
          { at: beats[0].start, lines: [2] },
          { at: beats[2].start, lines: [3] },
          { at: beats[5].start, lines: [4] },
        ]}
        swaps={[
          { line: 2, to: callLines[1], at: beats[0].start },
          { line: 3, to: callLines[2], at: beats[2].start },
          { line: 4, to: callLines[3], at: beats[5].start },
        ]}
      />
      <ReturnsDiagram
        display
        countFocus={progress(0) * (1 - progress(1))}
        countLinkFocus={Math.max(progress(1) * (1 - progress(2)), progress(5) * 1)}
        markFocus={progress(2) * (1 - progress(3))}
        markLinkFocus={progress(3) * (1 - progress(4, 0, 0.16))}
        boxFocus={progress(3) * (1 - progress(4, 0, 0.16))}
        change={progress(4, 0.16, 0.72)}
        firstShown={progress(1, 0.1, 0.5)}
        secondShown={progress(5, 0.1, 0.5)}
      />
    </ReturnsCanvas>
  );
}
