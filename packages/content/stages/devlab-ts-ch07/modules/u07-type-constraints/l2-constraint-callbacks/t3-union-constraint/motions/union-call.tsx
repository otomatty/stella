// 文と動きの対応 (左にコード 4 行、右に author の枠。渡す値は青、T と T に決まった型は紫、ピンクは強調。4 文目から pages の枠に入れ替わる)
// 0 「引数 value には、本の著者を渡します。」3 行目を明るくし、book.author に青の下線。枠に青い札「book.author」が出る。
// 1 「代わりの値には、文字列の不明を渡します。」"不明" に青の下線。青い札「不明」が出る。
// 2 「文字列を渡したので、T は string になります。」2 本の矢印が紫の札「T = string」に入る。
// 3 「戻り値も T なので、string です。」author に紫の下線。札から矢印が下りて紫の札「string」が出て、ピンクの枠で囲まれる。
// 4 「ページ数も同じ形で、T は number になります。」4 行目を明るくし、book.pages に青の下線。枠が pages に入れ替わり、青い札「book.pages」「0」、紫の札「T = number」が出る。
// 5 「戻り値も、number です。」pages に紫の下線。紫の札「number」が出て、ピンクの枠で囲まれる。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,300,1000,164]、1 行 36px)
// 0: 枠 [1056,200,820,440]、book.author [1080,270,280,80]。
// 1: 不明 [1080,400,280,80]。
// 2: 矢印 [1372,330,60,16]・[1372,440,60,16]、T = string [1444,300,300,150]。
// 3: 矢印 [1586,452,16,68]、string [1494,530,200,80]。
// 4: book.pages [1080,270,280,80]、0 [1080,400,280,80]、T = number [1444,300,300,150]。
// 5: number [1494,530,200,80]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { blue, Canvas, Card, HArrow, Tile, useMotionTime, VArrow, violet } from "./union-parts";

const lines = [
  "type Book = { title: string; author?: string; pages?: number };",
  'const book: Book = { title: "月の本" };',
  'const author = valueOr(book.author, "不明"); // => "不明"',
  "const pages = valueOr(book.pages, 0); // => 0",
];

type Vis = {
  card: number;
  first: number;
  second: number;
  link: number;
  tile: number;
  down: number;
  result: number;
  frame: number;
};

function CallFigure({
  title,
  first,
  second,
  secondJp,
  tLabel,
  resultLabel,
  vis,
  fade,
}: {
  title: string;
  first: string;
  second: string;
  secondJp?: boolean;
  tLabel: string;
  resultLabel: string;
  vis: Vis;
  fade: number;
}) {
  return (
    <g opacity={fade}>
      <Card x={1056} y={200} width={820} height={440} title={title} opacity={vis.card} />
      <Tile
        x={1080}
        y={270}
        width={280}
        fontSize={32}
        label={first}
        tone="blue"
        opacity={vis.first}
      />
      <Tile
        x={1080}
        y={400}
        width={280}
        label={second}
        tone="blue"
        jp={secondJp}
        opacity={vis.second}
      />
      <HArrow x1={1372} x2={1432} y={330} draw={vis.link} color="#0E0E10" />
      <HArrow x1={1372} x2={1432} y={440} draw={vis.link} color="#0E0E10" />
      <Tile
        x={1444}
        y={300}
        width={300}
        height={150}
        fontSize={36}
        label={tLabel}
        tone="violet"
        opacity={vis.tile}
      />
      <VArrow x={1594} y1={452} y2={520} draw={vis.down} color="#0E0E10" />
      <Tile
        x={1494}
        y={530}
        width={200}
        label={resultLabel}
        tone="violet"
        opacity={vis.result}
        frame={vis.frame}
      />
    </g>
  );
}

export default function UnionCall({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [2.6, 3.0, 3.2, 2.6, 3.2, 2.2]);
  const swap = progress(4, 0, 0.4);
  const author: Vis = {
    card: progress(0, 0.3, 0.8),
    first: progress(0, 0.9, 1.4),
    second: progress(1, 0.3, 0.8),
    link: progress(2, 0.3, 0.9),
    tile: progress(2, 0.7, 1.2),
    down: progress(3, 0.2, 0.7),
    result: progress(3, 0.6, 1.1),
    frame: progress(3, 1.0, 1.5),
  };
  const pages: Vis = {
    card: 1,
    first: progress(4, 0.2, 0.7),
    second: progress(4, 0.2, 0.7),
    link: progress(4, 0.8, 1.4),
    tile: progress(4, 1.2, 1.7),
    down: progress(5, 0.2, 0.7),
    result: progress(5, 0.6, 1.1),
    frame: progress(5, 1.0, 1.5),
  };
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
          { at: beats[0].start, lines: [2] },
          { at: beats[4].start, lines: [3] },
        ]}
        underlines={[
          {
            line: 2,
            text: "book.author",
            color: blue,
            from: beats[0].start + 0.8,
            to: beats[1].start,
          },
          { line: 2, text: '"不明"', color: blue, from: beats[1].start + 0.6, to: beats[3].start },
          {
            line: 2,
            text: "author",
            color: violet,
            from: beats[3].start + 0.3,
            to: beats[4].start,
          },
          {
            line: 3,
            text: "book.pages",
            color: blue,
            from: beats[4].start + 0.5,
            to: beats[5].start,
          },
          { line: 3, text: "pages", color: violet, from: beats[5].start + 0.3 },
        ]}
      />
      <CallFigure
        title="author"
        first="book.author"
        second="不明"
        secondJp
        tLabel="T = string"
        resultLabel="string"
        vis={author}
        fade={1 - swap}
      />
      <CallFigure
        title="pages"
        first="book.pages"
        second="0"
        tLabel="T = number"
        resultLabel="number"
        vis={{ ...pages, card: swap }}
        fade={swap}
      />
    </Canvas>
  );
}
