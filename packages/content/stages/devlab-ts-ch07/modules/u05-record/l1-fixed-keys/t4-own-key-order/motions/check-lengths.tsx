// 文と動きの対応 (左にコード、右にキーの札。上のパネル GENRES と下のパネル plan は最初から出ている)
// 0 「実行すると、題名の数が、2、1、3 の順に出ます。」7 行目を明るくする。上の札 (picture → novel → guide) に順にピンクの枠が移り、
//   枠が着くたびに、下の値の札が「length: 2」「length: 1」「length: 3」に替わる。
// 1 「ジャンルの順は、GENRES が決めています。」4 行目を明るくし、GENRES にすみれ色の下線。間にすみれ色の札「順は GENRES が決める」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,230,976,368]、1 行 39px)
// 0: 上のパネル [1044,200,832,150]、札 y=262。下のパネル [1044,440,832,220]、値の札 y=578 (3 つとも length)。
// 1: 札「順は GENRES が決める」 [1250,372,420,52]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Banner,
  blue,
  bottomHeight,
  bottomY,
  Canvas,
  Cell,
  type Genre,
  genres,
  keyCellY,
  Panel,
  topCellY,
  topHeight,
  topY,
  useMotionTime,
  valueCellY,
  violet,
} from "./key-parts";

const lines = [
  'type Genre = "picture" | "novel" | "guide";',
  "type ShelfPlan = Record<Genre, string[]>;",
  "// plan: ShelfPlan (前と同じ値)",
  "const GENRES: readonly Genre[] =",
  '  ["picture", "novel", "guide"];',
  "for (const genre of GENRES) {",
  "  console.log(plan[genre].length);",
  "}",
];
const counts = [2, 1, 3] as const;

export default function CheckLengths({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [3.6, 1.8]);
  const step = (i: number) => progress(0, 0.4 + i * 0.9, 0.6 + i * 0.9);
  // 枠は札から札へ移る。最後の札は次の文が始まるまで残る。
  const hot = (i: number) =>
    i < 2 ? step(i) * (1 - step(i + 1)) : step(i) * (1 - progress(1, 0, 0.3));
  const note = progress(1, 0.3, 0.7);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={230}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [6] },
          { at: beats[1].start, lines: [3] },
        ]}
        underlines={[{ line: 3, text: "GENRES", color: violet, from: beats[1].start }]}
      />
      <Panel top={topY} height={topHeight} title="GENRES: readonly Genre[]" color={violet} />
      {genres.map((g: Genre, i) => (
        <Cell key={g} col={i} y={topCellY} text={g} color={violet} hot={hot(i)} />
      ))}
      <Panel top={bottomY} height={bottomHeight} title="plan: ShelfPlan" color={blue} />
      {genres.map((g: Genre, i) => (
        <g key={g}>
          <Cell col={i} y={keyCellY} text={g} color={violet} />
          <Cell
            col={i}
            y={valueCellY}
            text={step(i) > 0.5 ? `length: ${counts[i]}` : "string[]"}
            color={blue}
          />
        </g>
      ))}
      <Banner text="順は GENRES が決める" color={violet} opacity={note} x={1250} width={420} />
    </Canvas>
  );
}
