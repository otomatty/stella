// 文と動きの対応 (左にコード、右に図)
// 0 「そこで、足す前に、棚番号が同じ行を find で探します。」2 行目を明るくし、find にピンクの下線。
//   図に青の札 rows (最初から出ている) と見出し行だけの表 と、紫の札 row (値は空) が出る。
// 1 「一度目は、空の返却表なので、結果は undefined です。」2 行目を明るくしたまま。row の値に灰色の undefined が出る。
// 2 「行が無ければ、push で棚の行を追加します。」7 行目を明るくし、push にピンクの下線。表に行 "A3" と 2 が出る。
// 3 「二度目の検索では、棚 A3 の行が見つかります。」2 行目を明るくする。undefined が消え、row の札から表の行へ紫の矢印。
// 4 「行があれば、その行の冊数に足します。」4 行目を明るくし、row.books += books にピンクの下線。行の books が 2 から 5。
// 5 「返却表は、棚 A3 の一行のままです。」5 行目を明るくする。表をピンクの枠で囲み、横に緑の ○。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,407]、1 行 39px)
// 0: 見出し行 [1160,310,480,60]、紫の札 row [1160,620,150,60]。
// 1: 0 に undefined [1340,620,380,60] (文字は灰)。
// 2: 1 に 1 行目 [1160,370,480,70]。
// 3: 紫の矢印 ([1235,614] から [1235,448])。undefined は消える。
// 5: ピンクの枠 [1148,298,504,154]、緑の ○ [1804,382,52,52] (中心 [1830,408])。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Arrow,
  BatchCanvas,
  blue,
  Check,
  Chip,
  chipRow,
  chipRows,
  mono,
  monoStyle,
  pink,
  rowBottom,
  TableFrame,
  TableHead,
  TableRow,
  tableX,
  useMotionTime,
  violet,
} from "./batch-parts";

export const lines = [
  "record(shelf: string, books: number): number {",
  "  const row = this.rows.find((r) => r.shelf === shelf);",
  "  if (row !== undefined) {",
  "    row.books += books;",
  "    return row.books;",
  "  }",
  "  this.rows.push({ shelf, books });",
  "  return books;",
  "}",
];

export default function BatchFindRow({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.5, 1.5, 1.5, 1.5, 1.5, 1.2]);
  const undefinedOpacity = progress(1, 0.3, 0.7) * (1 - progress(3, 0, 0.3));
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
          { at: beats[2].start, lines: [6] },
          { at: beats[3].start, lines: [1] },
          { at: beats[4].start, lines: [3] },
          { at: beats[5].start, lines: [4] },
        ]}
        underlines={[
          { line: 1, text: "find", color: pink, from: beats[0].start, to: beats[1].start },
          { line: 6, text: "push", color: pink, from: beats[2].start, to: beats[3].start },
          {
            line: 3,
            text: "row.books += books",
            color: pink,
            from: beats[4].start,
            to: beats[5].start,
          },
        ]}
      />
      <Chip name="rows" color={blue} {...chipRows} p={1} />
      <TableHead p={progress(0, 0.2, 0.6)} />
      <Chip name="row" color={violet} {...chipRow} p={progress(0, 0.5, 0.9)} />
      <text
        x={chipRow.x + 190}
        y={chipRow.y + 31}
        fontSize={34}
        fontFamily={mono}
        fontWeight={700}
        fill="#9A9AA4"
        dominantBaseline="central"
        opacity={undefinedOpacity}
        style={monoStyle}
      >
        undefined
      </text>
      <TableRow
        index={0}
        books="2"
        after="5"
        p={progress(2, 0.4, 0.8)}
        shift={progress(4, 0.5, 0.9)}
      />
      <Arrow
        from={[tableX + 75, chipRow.y - 6]}
        to={[tableX + 75, rowBottom(0) + 8]}
        color={violet}
        p={progress(3, 0.3, 0.8)}
      />
      <TableFrame rows={1} p={progress(5, 0.2, 0.6)} />
      <Check p={progress(5, 0.5, 0.9)} y={408} />
    </BatchCanvas>
  );
}
