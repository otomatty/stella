// 文と動きの対応 (左にコード 6 行、右に books の枠・fn の枠・合計の枠。T と book は紫、渡す値は青、ピンクは強調)
// 0 「呼ぶときは、本の一覧を渡します。」6 行目を明るくし、books に青の下線。books の枠に青い札「月の本」「海の本」が出る。
// 1 「一覧の要素は Book なので、T は Book になります。」2 行目を明るくし、Book[] に青の下線。books の枠の下に紫の札「T = Book」が出る。
// 2 「コールバックの引数 book も、同じ T なので Book です。」6 行目を明るくし、(book) に紫の下線。fn の枠が出て、
//   紫の札「T = Book」から矢印が下りて、入口の紫の札「book: Book」になる。
// 3 「だから、book.pages と、ページ数を読めます。」book.pages に青の下線。矢印と青の札「book.pages」が出る。
// 4 「320 と 250 を足して、合計は 570 です。」6 行目を明るくする。合計の枠に青の「320」「250」、ピンクの枠の「570」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,300,1000,272]、1 行 36px)
// 0: books の枠 [1056,150,820,190]、札 [1080,225,370,100]・[1480,225,370,100]。
// 1: 札 [1080,356,252,52]。
// 2: fn の枠 [1056,430,820,190]、矢印 [1198,412,16,88]、入口 [1080,510,330,80]。
// 3: 矢印 [1430,550,60,16]、札 [1500,510,330,80]。
// 4: 合計の枠 [1056,670,820,170]、札 [1080,736,150,80]・[1290,736,150,80]、570 [1500,736,170,80]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  Canvas,
  Card,
  HArrow,
  Sign,
  Tile,
  useMotionTime,
  VArrow,
  violet,
} from "./callback-parts";

const lines = [
  "type Book = { title: string; pages: number };",
  "const books: Book[] = [",
  '  { title: "月の本", pages: 320 },',
  '  { title: "海の本", pages: 250 },',
  "];",
  "console.log(totalBy(books, (book) => book.pages)); // => 570",
];

export default function TotalByCall({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [2.2, 3.0, 3.6, 3.0, 3.4]);
  const list = progress(0, 0.3, 0.8);
  const chip = progress(1, 0.5, 1.0);
  const fnCard = progress(2, 0.2, 0.7);
  const link = progress(2, 0.8, 1.6);
  const entry = progress(2, 1.4, 1.9);
  const out = progress(3, 0.4, 1.0);
  const outTile = progress(3, 0.9, 1.4);
  const sums = progress(4, 0.3, 0.9);
  const total = progress(4, 1.0, 1.6);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={300}
        width={1000}
        fontSize={24}
        time={time}
        lit={[
          { at: beats[0].start, lines: [5] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [5] },
          { at: beats[4].start, lines: [5] },
        ]}
        underlines={[
          { line: 5, text: "books", color: blue, from: beats[0].start + 0.3, to: beats[1].start },
          { line: 1, text: "Book[]", color: blue, from: beats[1].start + 0.3, to: beats[2].start },
          {
            line: 5,
            text: "(book)",
            color: violet,
            from: beats[2].start + 0.8,
            to: beats[3].start,
          },
          {
            line: 5,
            text: "book.pages",
            color: blue,
            from: beats[3].start + 0.3,
            to: beats[4].start,
          },
        ]}
      />
      <Card x={1056} y={150} width={820} height={190} title="books" opacity={list} />
      <Tile
        x={1080}
        y={225}
        width={370}
        height={100}
        label="月の本"
        sub="pages: 320"
        tone="blue"
        jp
        opacity={list}
      />
      <Tile
        x={1480}
        y={225}
        width={370}
        height={100}
        label="海の本"
        sub="pages: 250"
        tone="blue"
        jp
        opacity={list}
      />
      <Tile
        x={1080}
        y={356}
        width={252}
        height={52}
        fontSize={30}
        label="T = Book"
        tone="violet"
        opacity={chip}
      />
      <Card x={1056} y={430} width={820} height={190} title="fn" opacity={fnCard} />
      <VArrow x={1206} y1={412} y2={500} draw={link} color={violet} />
      <Tile
        x={1080}
        y={510}
        width={330}
        label="book: Book"
        tone="violet"
        fontSize={34}
        opacity={entry}
      />
      <HArrow x1={1430} x2={1490} y={550} draw={out} color="#0E0E10" />
      <Tile
        x={1500}
        y={510}
        width={330}
        label="book.pages"
        tone="blue"
        fontSize={34}
        opacity={outTile}
      />
      <Card x={1056} y={670} width={820} height={170} title="合計" opacity={sums} />
      <Tile x={1080} y={736} width={150} label="320" tone="blue" opacity={sums} />
      <Sign x={1260} y={776} label="+" opacity={sums} />
      <Tile x={1290} y={736} width={150} label="250" tone="blue" opacity={sums} />
      <Sign x={1470} y={776} label="=" opacity={total} />
      <Tile x={1500} y={736} width={170} label="570" tone="blue" opacity={total} frame={total} />
    </Canvas>
  );
}
