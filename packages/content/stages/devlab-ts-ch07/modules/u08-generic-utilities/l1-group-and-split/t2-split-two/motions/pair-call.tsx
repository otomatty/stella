// 文と動きの対応 (左にコード、右に図)。コードの枠は [24,180,976,351] (fontSize 26、1 行 39px)。pair-return の図を引き継ぐ。
// 0 「三冊の本と、三百ページ以上かの判定を渡します。」7〜9 行目を明るくし、books と判定の関数に青の下線。
//   青い札 items にチップ 3 つ (320・250・410) と、判定の札「pages >= 300」が出る。
// 1 「型引数を書かなくても、T は Book になります。」1・2 行目を明るくし、Book[] に紫の下線。items の札に紫の「T = Book」が付く。
// 2 「三百ページ以上の二冊が、一つ目の枠に入ります。」7 行目を明るくし、320 と 410 のチップが戻り値の札の左の箱へ移る。
// 3 「二百五十ページの一冊が、二つ目の枠に入ります。」250 のチップが右の箱へ移る。
// 4 「返った二つの束を、分割代入で thick と thin に受け取ります。」7 行目を明るくし、[thick, thin] に青の下線。
//   箱の上に青の名前 thick・thin が付き、戻り値の札をピンクの輪で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: items の札 [1044,150,832,190]、判定の札 [1590,222,262,80]。
// 1: 0 に「T = Book」 [1190,164,170,38]。
// 2: 戻り値の札 [1044,400,832,300]、左の箱にチップ [1088,520,150,80]・[1258,520,150,80]。
// 3: 右の箱にチップ [1484,520,150,80]。
// 4: 箱の名前 [1088,460,100,30]・[1484,460,80,30]、輪 [1036,392,848,316]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Box,
  Canvas,
  Card,
  Chip,
  Label,
  Mono,
  Tag,
  blue,
  boxX,
  boxY,
  ink,
  lerp,
  useMotionTime,
  violet,
} from "./split-parts";

const lines = [
  "type Book = { id: number; pages: number };",
  "const books: Book[] = [",
  "  { id: 1, pages: 320 },",
  "  { id: 2, pages: 250 },",
  "  { id: 3, pages: 410 },",
  "];",
  "const [thick, thin] = twoPiles(",
  "  books, (book) => book.pages >= 300,",
  ");",
];
// チップ: 元の位置と、移った先 (箱の番号・箱の中の番号)
const chips = [
  { value: "320", from: 0, box: 0, slot: 0, beat: 2 },
  { value: "250", from: 1, box: 1, slot: 0, beat: 3 },
  { value: "410", from: 2, box: 0, slot: 1, beat: 2 },
] as const;

export default function PairCall({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.4, 1.4, 1.6, 1.4, 1.8]);
  const items = progress(0);
  const typeTag = progress(1);
  const move = [progress(2, 0, 0.6), progress(3, 0, 0.6)];
  const names = progress(4, 0, 0.4);
  const ring = progress(4, 0.4, 0.8);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={180}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [6, 7, 8] },
          { at: beats[1].start, lines: [0, 1] },
          { at: beats[2].start, lines: [7] },
          { at: beats[4].start, lines: [6] },
        ]}
        underlines={[
          { line: 7, text: "books", color: blue, from: beats[0].start, to: beats[1].start },
          {
            line: 7,
            text: "(book) => book.pages >= 300",
            color: blue,
            from: beats[0].start,
            to: beats[1].start,
          },
          { line: 1, text: "Book", color: violet, from: beats[1].start, to: beats[2].start },
          { line: 6, text: "[thick, thin]", color: blue, from: beats[4].start },
        ]}
      />
      <Card y={150} height={190} color={blue} title="items" />
      <Tag x={1190} y={164} width={170} color={violet} opacity={typeTag}>
        T = Book
      </Tag>
      <g opacity={items}>
        <rect
          x={1590}
          y={222}
          width={262}
          height={80}
          rx={14}
          fill="#F4F4F7"
          stroke={blue}
          strokeWidth={3}
        />
        <Mono x={1721} y={262} size={26} fill={blue} anchor="middle">
          pages &gt;= 300
        </Mono>
      </g>
      <Card y={400} height={300} color={ink} title="戻り値" glow={ring} />
      <Box index={0} dashed />
      <Box index={1} dashed />
      <Label x={boxX[0] + 388 - 20} y={boxY + 30} anchor="end">
        一つ目
      </Label>
      <Label x={boxX[1] + 388 - 20} y={boxY + 30} anchor="end">
        二つ目
      </Label>
      <Mono x={boxX[0] + 20} y={boxY + 30} size={28} fill={blue} opacity={names}>
        thick
      </Mono>
      <Mono x={boxX[1] + 20} y={boxY + 30} size={28} fill={blue} opacity={names}>
        thin
      </Mono>
      {chips.map(({ value, from, box, slot, beat }) => {
        const t = move[beat - 2];
        const x0 = 1068 + 170 * from;
        const x1 = boxX[box] + 20 + 170 * slot;
        return (
          <g key={value}>
            <Chip x={x0} y={222} value={value} opacity={items * (1 - 0.75 * t)} />
            <Chip x={lerp(x0, x1, t)} y={lerp(222, 520, t)} value={value} opacity={t > 0 ? 1 : 0} />
          </g>
        );
      })}
    </Canvas>
  );
}
