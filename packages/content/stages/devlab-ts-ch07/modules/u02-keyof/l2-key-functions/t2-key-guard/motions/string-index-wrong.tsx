// 文と動きの対応 (左にコード、右に型の札と、検索欄の文字の札)
// 0 「本体は、検索欄の文字 text で、本の値を読もうとします。」6 行目を明るくし、text に青の下線。すみれ色の型のパネル (4 つの札) と、青の文字のパネル (札 "pages") が出る。
// 1 「ところが、このコードはコンパイルエラーになります。」6 行目のまま、book[text] をピンクの下線にする。間にピンクの札「コンパイルエラー」が出る。
// 2 「text は string 型で、keyof Book ではありません。」5 行目を明るくし、text: string に青の下線。文字のパネルに "isbn" と "abc" の札 (ピンクの破線) が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,260,976,290]、1 行 39px)
// 0: 型のパネル [1044,200,832,220]、文字のパネル [1044,490,832,220]、札 "pages" [1068,552,370,60]。
// 1: 札「コンパイルエラー」 [1204,430,512,52]。
// 2: 札 "isbn" [1468,552,370,60]、札 "abc" [1068,628,370,60]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  allKeys,
  Banner,
  blue,
  bottomY,
  Canvas,
  cellOrigin,
  Panel,
  pink,
  Tag,
  TypeTag,
  topY,
  useMotionTime,
  violet,
} from "./key-parts";

const lines = [
  "type Book = { id: number; title: string;",
  "  author: string; pages: number };",
  'const book: Book = { id: 3, title: "月の本",',
  '  author: "山田", pages: 320 };',
  "function readField(text: string) {",
  "  return book[text];",
  "}",
];

export default function StringIndexWrong({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.8, 1.5, 1.6]);
  const first = progress(0, 0.3, 0.8);
  const error = progress(1, 0.1, 0.5);
  const more = progress(2, 0.2, 0.7);
  const slots = [
    cellOrigin("id", bottomY),
    cellOrigin("title", bottomY),
    cellOrigin("author", bottomY),
  ];
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={260}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [5] },
          { at: beats[2].start, lines: [4] },
        ]}
        underlines={[
          { line: 5, text: "text", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 5, text: "book[text]", color: pink, from: beats[1].start, to: beats[2].start },
          { line: 4, text: "text: string", color: blue, from: beats[2].start },
        ]}
      />
      <Panel top={topY} title="型 Book" color={violet} opacity={first} />
      {allKeys.map((name) => (
        <TypeTag key={name} name={name} top={topY} opacity={first} />
      ))}
      <Panel top={bottomY} title="検索欄の text: string" color={blue} opacity={first} />
      <Tag x={slots[0].x} y={slots[0].y} label={'"pages"'} color={blue} opacity={first} />
      <Tag x={slots[1].x} y={slots[1].y} label={'"isbn"'} color={blue} opacity={more} ghost />
      <Tag x={slots[2].x} y={slots[2].y} label={'"abc"'} color={blue} opacity={more} ghost />
      <Banner text="コンパイルエラー" color={pink} opacity={error} />
    </Canvas>
  );
}
