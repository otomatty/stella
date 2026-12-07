// 文と動きの対応 (左にコード、右に型変数 T の箱と値の札。T は紫、渡す値は青、強調はピンク)
// 0 「コードでは、本の札は、book という値です。」1 行目を明るくし、book に青の下線。青い札 { title: "月の本" } が出る。
// 1 「型変数 T の後ろに、extends object と書きます。」2 行目を明るくし、extends object に紫の下線。紫の箱「どんな型でも入る」が出る。
// 2 「これで、T はオブジェクトに限られます。」箱の説明が「オブジェクトだけ」に替わり、青い札にピンクの枠が付く。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,300,1000,~460]、1 行 42px)
// 0: 札 [1056,420,520,96]。
// 1: 箱 [1056,200,820,120]。
// 2: 札の枠 [1046,410,540,116]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  Canvas,
  codeFont,
  codeWidth,
  codeX,
  codeY,
  shelfCode,
  TBox,
  ValueCard,
  useMotionTime,
  violet,
} from "./shelf-parts";

export default function ObjectLimit({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [2.8, 2.8, 3.0]);
  const book = progress(0, 0.3, 0.9);
  const box = progress(1, 0.3, 0.9);
  const swap = progress(2, 0.2, 0.7);
  return (
    <Canvas>
      <CodePane
        lines={[...shelfCode]}
        x={codeX}
        y={codeY}
        width={codeWidth}
        fontSize={codeFont}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
        ]}
        underlines={[
          { line: 0, text: "book", color: blue, from: beats[0].start + 0.3 },
          { line: 1, text: "extends object", color: violet, from: beats[1].start + 0.3 },
        ]}
      />
      <TBox
        x={1056}
        y={200}
        width={820}
        height={120}
        caption="どんな型でも入る"
        opacity={box}
        captionOpacity={1 - swap}
      />
      <text
        x={1180}
        y={260}
        dominantBaseline="central"
        fontSize={38}
        fontWeight={700}
        opacity={swap}
      >
        オブジェクトだけ
      </text>
      <ValueCard
        x={1056}
        y={420}
        width={520}
        label={'{ title: "月の本" }'}
        fontSize={34}
        opacity={book}
        frame={swap}
      />
    </Canvas>
  );
}
