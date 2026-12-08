// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、案内文の組み立てを親の notice に書きます。」3〜5 行目を明るくする。図に青の箱 BoothUse と行 notice が出る。
// 1 「notice は、this の maxMinutes を呼んで上限を得ます。」4 行目の this.maxMinutes() にピンクの下線。青の箱に行「maxMinutes → 60」が出る。
// 2 「QuietBooth は、maxMinutes だけを上書きします。」8 行目の override maxMinutes() に紫の下線。紫の箱と extends の矢印が出る。
// 3 「静かなブースの値で、notice を呼びます。」10 行目を明るくする (QuietBooth に紫の下線)。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,446]、1 行 39px)
// 0: 青の箱 [1060,230,480,240]、名前の札 [1084,200,250,60]、行 notice [1080,380,440,60]。
// 1: 0 に行 maxMinutes → 60 [1080,290,440,60]。
// 2: 紫の箱 [1060,600,480,150]、名前の札 [1084,570,290,60]、行 [1080,660,440,60]、extends [1480,474〜596]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { BoothDiagram, Canvas, lines, pink, useMotionTime, violet } from "./booth-notice-parts";

export default function BoothNoticeBuild({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.5, 1.5, 1.5, 1.2]);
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
          { at: beats[0].start, lines: [2, 3, 4] },
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [7] },
          { at: beats[3].start, lines: [9] },
        ]}
        underlines={[
          {
            line: 3,
            text: "this.maxMinutes()",
            color: pink,
            from: beats[1].start,
            to: beats[2].start,
          },
          {
            line: 7,
            text: "override maxMinutes()",
            color: violet,
            from: beats[2].start,
            to: beats[3].start,
          },
          { line: 9, text: "QuietBooth", color: violet, from: beats[3].start },
        ]}
      />
      <BoothDiagram
        blueShow={progress(0, 0.2, 0.7)}
        blueNotice={progress(0, 0.5, 0.9)}
        blueMax={progress(1, 0.3, 0.8)}
        violetShow={progress(2, 0.3, 0.9)}
      />
    </Canvas>
  );
}
