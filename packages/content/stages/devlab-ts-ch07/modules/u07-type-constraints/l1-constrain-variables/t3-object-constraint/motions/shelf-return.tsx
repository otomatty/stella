// 文と動きの対応 (左にコード、右に前の場面の終わりの絵から続ける。T は紫、渡す値は青、強調はピンク)
// 0 「戻り値の型は、T と棚の項目を、& でつなぎます。」5 行目を明るくし、T & { shelf: string } に紫の下線。
//   「戻り値の型」の行に、紫の T、ピンクの &、灰色の { shelf: string } が出る。
// 1 「返す値は、受け取った項目を広げて、棚を足します。」6 行目を明るくし、...item に青の下線。「返す値」の行に青い札が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,300,1000,~460]、1 行 42px)
// 前の絵: 箱 [1056,200,820,120]、札 [1056,420,520,96]。
// 0: T [1056,570,110,76]、& [1216,608,64,64]、{ shelf: string } [1276,570,420,76]。
// 1: 札 [1056,725,800,96]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  AndSign,
  blue,
  Canvas,
  codeFont,
  codeWidth,
  codeX,
  codeY,
  grey,
  shelfCode,
  TBox,
  TypeCard,
  ValueCard,
  useMotionTime,
  violet,
} from "./shelf-parts";

export default function ShelfReturn({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [3.2, 3.2]);
  const typeRow = progress(0, 0.3, 0.9);
  const andFrame = progress(0, 0.9, 1.4);
  const valueRow = progress(1, 0.4, 1.0);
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
          { at: beats[0].start, lines: [4] },
          { at: beats[1].start, lines: [5] },
        ]}
        underlines={[
          {
            line: 4,
            text: "T & { shelf: string }",
            color: violet,
            from: beats[0].start + 0.3,
            to: beats[1].start,
          },
          { line: 5, text: "...item", color: blue, from: beats[1].start + 0.3 },
        ]}
      />
      <TBox x={1056} y={200} width={820} height={120} caption="オブジェクトだけ" />
      <ValueCard x={1056} y={420} width={520} label={'{ title: "月の本" }'} fontSize={34} />
      <text x={1056} y={540} fontSize={28} fontWeight={700} fill={grey} opacity={typeRow}>
        戻り値の型
      </text>
      <TypeCard x={1056} y={570} width={110} label="T" tone="violet" opacity={typeRow} />
      <AndSign x={1248} y={608} opacity={typeRow} frame={andFrame} />
      <TypeCard
        x={1306}
        y={570}
        width={420}
        label="{ shelf: string }"
        tone="grey"
        opacity={typeRow}
      />
      <text x={1056} y={697} fontSize={28} fontWeight={700} fill={grey} opacity={valueRow}>
        返す値
      </text>
      <ValueCard
        x={1056}
        y={725}
        width={800}
        label={'{ title: "月の本", shelf: "B2" }'}
        fontSize={34}
        opacity={valueRow}
        frame={valueRow}
      />
    </Canvas>
  );
}
