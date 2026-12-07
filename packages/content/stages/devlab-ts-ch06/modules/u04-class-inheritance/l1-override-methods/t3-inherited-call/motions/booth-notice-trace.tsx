// 文と動きの対応 (左にコード、右に図)。図は場面 2 の終わりの状態 (2 つの箱と extends) から始める。
// 0 「notice の this は、呼び出しに使った値を指します。」4 行目の this にピンクの下線。this の札 (紫の地「QuietBooth の値」) が出る。
// 1 「この値で maxMinutes を呼ぶと、子の処理が 30 を返します。」8 行目を明るくする。this の札から紫の箱の行「maxMinutes → 30」へピンクの矢印。その行を強調。
// 2 「その数字を入れた案内文は、30 分までです。」10 行目を明るくする。結果の札 "30 分まで" (紫の枠) が出る。
// 3 「今度は、通常のブースの値で notice を呼びます。」10 行目を new BoothUse().notice(); に書き換える。this の札が青の地「BoothUse の値」に替わり、矢印と結果の札は消える。
// 4 「this が通常のブースなので、案内は 60 分までです。」4 行目の this にピンクの下線。this の札から青の箱の行「maxMinutes → 60」へピンクの矢印。結果の札 "60 分まで" (青の枠) が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,446]、1 行 39px)
// 0: this の札 [1620,440,260,100]。
// 1: 0 に矢印 ([1616,470] から [1528,690])、行の枠 [1072,652,456,76]。
// 2: 1 に結果の札 [1620,640,260,84] (紫の枠)。
// 3: this の札 (青の地)。矢印・行の枠・結果の札は無い。
// 4: 3 に矢印 ([1616,470] から [1528,320])、行の枠 [1072,282,456,76]、結果の札 [1620,640,260,84] (青の枠)。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { BoothDiagram, Canvas, lines, pink, useMotionTime } from "./booth-notice-parts";

export default function BoothNoticeTrace({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.5, 1.8, 1.5, 1.5, 1.8]);
  const out = 1 - progress(3, 0, 0.3);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={257}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3] },
          { at: beats[1].start, lines: [7] },
          { at: beats[2].start, lines: [9] },
          { at: beats[3].start, lines: [9] },
          { at: beats[4].start, lines: [3] },
        ]}
        swaps={[{ line: 9, to: "new BoothUse().notice();", at: beats[3].start + 0.2 }]}
        underlines={[
          { line: 3, text: "this", color: pink, from: beats[0].start, to: beats[1].start },
          { line: 3, text: "this", color: pink, from: beats[4].start },
        ]}
      />
      <BoothDiagram
        thisShow={progress(0, 0.3, 0.8)}
        thisMix={progress(3, 0.1, 0.5)}
        arrowViolet={Math.min(progress(1, 0.3, 0.9), out)}
        frameVioletMax={Math.min(progress(1, 0.6, 1.0), out)}
        resultViolet={Math.min(progress(2, 0.4, 0.9), out)}
        arrowBlue={progress(4, 0.3, 0.9)}
        frameBlueMax={progress(4, 0.6, 1.0)}
        resultBlue={progress(4, 0.5, 1.0)}
      />
    </Canvas>
  );
}
