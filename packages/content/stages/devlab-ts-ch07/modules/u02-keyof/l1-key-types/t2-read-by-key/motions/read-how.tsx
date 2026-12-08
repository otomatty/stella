// 文と動きの対応 (左にコード、右に図)。動画の文は 8 つ。
// 0 「コードでは、本の項目は Book 型です。」1〜3 行目を明るくし、Book に青の下線。青の札 Book (id・title・author・pages と型) を出す。
// 1 「項目の名前を受け取る引数 key は、keyof Book 型です。」6 行目を明るくし、keyof Book に紫の下線。紫の札 key (四つの項目名) を出す。
// 2 「book[key] は、key の名前の項目を読みます。」8 行目を明るくし、book[key] に紫の下線。紫の矢印が 4 本、key の札から Book の札へ伸びる。
// 3 「key は四つのどれかなので、読む値の型も四つのどれかです。」8 行目のまま。札 戻り値 に、値の型の枠 (number・string・string・number) が順に並ぶ。
// 4 「同じ型をまとめると、string と number の二種類です。」四つの枠が消え、二つの型 (string・number) が「|」でつながって並ぶ。
// 5 「戻り値の型は、Book[keyof Book] と書きます。」7 行目を明るくし、Book[keyof Book] にピンクの下線。札 戻り値 の題に「: Book[keyof Book]」が付く。
// 6 「これで、string か number のユニオン型になります。」7 行目のまま。二つの型の枠がピンクで囲まれる。
// 7 「値の型を集める書き方は、前に見た形と同じです。」7 行目のまま。札の下に、ピンクの文字「キーで読み、値の型を集める」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,180,976,396])
// 0: Book の札 [1044,140,832,190]。
// 1: key の札 [1044,400,832,190]。
// 2: 矢印 [1143,336,24,60]・[1345,336,24,60]・[1547,336,24,60]・[1749,336,24,60]。
// 3: 戻り値の札 [1044,660,832,190] に枠 4 つ。
// 4: 戻り値の札に二つの型 [1060,720,388,110]・[1468,720,388,110]。
// 5: 戻り値の札の題。
// 6: 囲み [1054,714,400,122]・[1462,714,400,122]。
// 7: 文字 [1044,880,832,60]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  CardFrame,
  Canvas,
  ReadCode,
  Slot,
  UnionChips,
  UpArrow,
  blue,
  cardY,
  fieldNames,
  fieldTypes,
  ink,
  pink,
  useMotionTime,
  violet,
} from "./read-parts";

const lines = [
  "type Book = {",
  "  id: number; title: string; author: string; pages: number;",
  "};",
  "function readField(",
  "  book: Book,",
  "  key: keyof Book,",
  "): Book[keyof Book] {",
  "  return book[key];",
  "}",
];

export default function ReadHow({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 0.8, 0.8, 1.0, 1.2, 0.8, 0.8, 0.8]);
  const book = progress(0);
  const key = progress(1);
  const arrows = progress(2, 0, 0.5);
  const result = progress(3, 0, 0.3);
  const chip = (index: number) => progress(3, 0.2 + 0.25 * index, 0.5 + 0.25 * index);
  const merge = progress(4, 0, 0.3);
  const union = progress(4, 0.25, 0.65);
  const tail = progress(5);
  const ring = progress(6);
  const caption = progress(7);
  return (
    <Canvas>
      <ReadCode
        time={time}
        lines={lines}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2] },
          { at: beats[1].start, lines: [5] },
          { at: beats[2].start, lines: [7] },
          { at: beats[5].start, lines: [6] },
        ]}
        underlines={[
          { line: 0, text: "Book", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 5, text: "keyof Book", color: violet, from: beats[1].start, to: beats[2].start },
          { line: 7, text: "book[key]", color: violet, from: beats[2].start, to: beats[5].start },
          { line: 6, text: "Book[keyof Book]", color: pink, from: beats[5].start },
        ]}
      />
      <CardFrame y={cardY.book} color={blue} name="Book" opacity={book} />
      {fieldNames.map((name, index) => (
        <Slot
          key={name}
          index={index}
          y={cardY.book}
          name={name}
          value={fieldTypes[index]}
          valueColor={blue}
          opacity={book}
        />
      ))}
      <CardFrame y={cardY.key} color={violet} name="key" tail=": keyof Book" opacity={key} />
      {fieldNames.map((name, index) => (
        <Slot
          key={name}
          index={index}
          y={cardY.key}
          value={`"${name}"`}
          valueColor={violet}
          opacity={key}
        />
      ))}
      {fieldNames.map((name, index) => (
        <UpArrow
          key={name}
          index={index}
          fromY={cardY.key - 6}
          toY={cardY.book + 190 + 8}
          color={violet}
          opacity={arrows}
        />
      ))}
      <CardFrame
        y={cardY.result}
        color={ink}
        name="戻り値"
        nameWidth={96}
        tail=": Book[keyof Book]"
        tailOpacity={tail}
        opacity={result}
      />
      {fieldNames.map((name, index) => (
        <Slot
          key={name}
          index={index}
          y={cardY.result}
          value={fieldTypes[index]}
          valueColor={blue}
          opacity={chip(index) * (1 - merge)}
        />
      ))}
      <UnionChips y={cardY.result} opacity={union} glow={ring} />
      <text
        x={1460}
        y={cardY.result + 190 + 56}
        fontSize={36}
        fontWeight={700}
        fill={pink}
        textAnchor="middle"
        dominantBaseline="central"
        opacity={caption}
      >
        キーで読み、値の型を集める
      </text>
    </Canvas>
  );
}
