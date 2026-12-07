// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、返却表は配列 rows です。」2 行目を明るくし、rows に青の下線。図に青の札 rows と、見出し行だけの表が出る。
// 1 「まず、呼ばれるたびに push で行を足してみます。」4 行目を明るくし、push にピンクの下線。図は変えない。
// 2 「一度目で、棚 A3 の行ができます。」9 行目を明るくする。表に行 "A3" と 2 が出る。
// 3 「二度目でも、棚 A3 の行がもう一つできてしまいます。」10 行目を明るくする。表に 2 行目 "A3" と 3 が出て、
//   2 つの行をピンクの枠で囲み、横に赤い ✕。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,446]、1 行 39px)
// 0: 青の札 [1160,226,150,60]、見出し行 [1160,310,480,60]。
// 2: 0 に 1 行目 [1160,370,480,70]。
// 3: 2 に 2 行目 [1160,440,480,70]、ピンクの枠 [1148,298,504,224]、赤い ✕ [1814,392,32,32] (中心 [1830,408])。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  BatchCanvas,
  blue,
  Chip,
  chipRows,
  Cross,
  pink,
  TableFrame,
  TableHead,
  TableRow,
  useMotionTime,
} from "./batch-parts";

export const lines = [
  "class ReturnBatch {",
  "  private readonly rows: ReturnRow[] = [];",
  "  record(shelf: string, books: number): number {",
  "    this.rows.push({ shelf, books });",
  "    return books;",
  "  }",
  "}",
  "const batch = new ReturnBatch();",
  'batch.record("A3", 2);',
  'batch.record("A3", 3);',
];

export default function BatchPushOnly({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.5, 1.5, 1.2, 1.5]);
  return (
    <BatchCanvas>
      <CodePane
        lines={lines}
        x={24}
        y={257}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: -0.3, lines: [1] },
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [8] },
          { at: beats[3].start, lines: [9] },
        ]}
        underlines={[
          { line: 1, text: "rows", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 3, text: "push", color: pink, from: beats[1].start, to: beats[2].start },
        ]}
      />
      <Chip name="rows" color={blue} {...chipRows} p={progress(0, 0.2, 0.6)} />
      <TableHead p={progress(0, 0.4, 0.8)} />
      <TableRow index={0} books="2" p={progress(2, 0.3, 0.7)} />
      <TableRow index={1} books="3" p={progress(3, 0.3, 0.7)} />
      <TableFrame rows={2} p={progress(3, 0.7, 1.1)} />
      <Cross p={progress(3, 0.9, 1.3)} y={408} />
    </BatchCanvas>
  );
}
