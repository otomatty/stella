// 文と動きの対応 (左にコード、右に T が決まった型の札。T は紫、渡す値は青、強調はピンク)
// 0 「本の札を渡すと、T は書名を持つ型になります。」8 行目を明るくし、book に青の下線。紫の札 { title: string } と、青い札が出る。
// 1 「戻り値の型は、書名と棚の、両方を持つ型になります。」5 行目を明るくする。紫の札、&、灰色の札 { shelf: string } が並ぶ。
// 2 「だから、tagged の書名も棚も、読めます。」9 行目を明るくし、tagged.title と tagged.shelf に青の下線。青い札「title」「shelf」にピンクの枠。
// 3 「表示すると、月の本と B2 が出ます。」ピンクの枠の札「月の本」「B2」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,300,1000,~460]、1 行 42px)
// 0: 紫の札 [1056,200,330,76]、青い札 [1056,310,520,96]。
// 1: 紫の札 [1056,470,330,76]、& [1436,508,64,64]、灰色の札 [1486,470,330,76]。
// 2: 札 [1056,620,230,96]・[1326,620,230,96]。
// 3: 札 [1056,800,230,96]・[1326,800,230,96]。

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
  TypeCard,
  ValueCard,
  useMotionTime,
} from "./shelf-parts";

export default function ShelfCheck({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [3.2, 3.4, 3.0, 3.0]);
  const first = progress(0, 0.3, 0.9);
  const row = progress(1, 0.3, 0.9);
  const read = progress(2, 0.3, 0.9);
  const out = progress(3, 0.3, 0.9);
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
          { at: beats[0].start, lines: [7] },
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [8] },
          { at: beats[3].start, lines: [8] },
        ]}
        underlines={[
          { line: 7, text: "book", color: blue, from: beats[0].start + 0.3, to: beats[1].start },
          { line: 8, text: "tagged.title", color: blue, from: beats[2].start + 0.3 },
          { line: 8, text: "tagged.shelf", color: blue, from: beats[2].start + 0.3 },
        ]}
      />
      <text x={1056} y={178} fontSize={28} fontWeight={700} fill={grey} opacity={first}>
        T の型
      </text>
      <TypeCard
        x={1056}
        y={200}
        width={330}
        label="{ title: string }"
        tone="violet"
        fontSize={28}
        opacity={first}
      />
      <ValueCard
        x={1056}
        y={310}
        width={520}
        label={'{ title: "月の本" }'}
        fontSize={34}
        opacity={first}
      />
      <text x={1056} y={448} fontSize={28} fontWeight={700} fill={grey} opacity={row}>
        戻り値の型
      </text>
      <TypeCard
        x={1056}
        y={470}
        width={330}
        label="{ title: string }"
        tone="violet"
        fontSize={28}
        opacity={row}
      />
      <AndSign x={1436} y={508} opacity={row} />
      <TypeCard
        x={1486}
        y={470}
        width={330}
        label="{ shelf: string }"
        tone="grey"
        fontSize={28}
        opacity={row}
      />
      <ValueCard x={1056} y={620} width={230} label="title" opacity={read} frame={read} />
      <ValueCard x={1326} y={620} width={230} label="shelf" opacity={read} frame={read} />
      <text x={1056} y={776} fontSize={28} fontWeight={700} fill={grey} opacity={out}>
        表示される値
      </text>
      <ValueCard
        x={1056}
        y={800}
        width={230}
        label="月の本"
        family="Noto Sans JP"
        opacity={out}
        frame={out}
      />
      <ValueCard x={1326} y={800} width={230} label="B2" opacity={out} frame={out} />
    </Canvas>
  );
}
