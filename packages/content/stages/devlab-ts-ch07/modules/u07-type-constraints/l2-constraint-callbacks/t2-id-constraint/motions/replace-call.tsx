// 文と動きの対応 (左にコード 8 行、右に books の枠・条件と T・patch の枠・next の枠。T は紫、渡す値は青、ピンクは強調)
// 0 「呼ぶときは、本の一覧を渡します。」7 行目を明るくし、books に青の下線。books の枠に青い札「id: 1」「id: 2」「id: 3」が出る。
// 1 「Book は id を持つので、T は Book になります。」1 行目を明るくし、id: number に紫の下線。灰色の「id: number」から矢印が伸び、紫の札「T = Book」が出る。
// 2 「番号は 2 を渡して、直す本を決めます。」7 行目を明るくし、2 に青の下線。books の枠の「id: 2」の札がピンクの枠で囲まれる。
// 3 「patch には、pages だけの値を渡せます。」7 行目を明るくし、{ pages: 400 } に青の下線。
//   patch の枠に青の「{ pages: 400 }」から矢印が伸び、紫の「Partial<Book>」の札が出る。
// 4 「2 番の本だけが、400 ページに置き換わります。」7 行目を明るくし、next に青の下線。next の枠に札が 3 枚並び、2 枚目だけ「pages: 400」でピンクの枠で囲まれる。
// 5 「ページ数を並べると、320、400、180 です。」8 行目を明るくし、結果に青の下線。青い札「[320, 400, 180]」がピンクの枠で出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,300,1000,288]、1 行 36px)
// 0: books の枠 [1056,130,820,190]、札 [1080,200,230,100]・[1340,200,230,100]・[1600,200,230,100]。
// 1: 条件 [1080,340,260,60]、矢印 [1360,360,70,16]、T = Book [1450,344,252,52]。
// 2: ピンクの枠 [1330,190,250,120]。
// 3: patch の枠 [1056,420,820,170]、値 [1080,485,340,80]、矢印 [1440,515,60,16]、型 [1520,485,320,80]。
// 4: next の枠 [1056,610,820,190]、札 [1080,680,230,100]・[1340,680,230,100]・[1600,680,230,100]、ピンクの枠 [1330,670,250,120]。
// 5: 結果の札 [1080,830,420,70]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { blue, Canvas, Card, HArrow, Tile, useMotionTime, violet } from "./replace-parts";

const lines = [
  "type Book = { id: number; title: string; pages: number };",
  "const books: Book[] = [",
  '  { id: 1, title: "月の本", pages: 320 },',
  '  { id: 2, title: "海の本", pages: 250 },',
  '  { id: 3, title: "星の本", pages: 180 },',
  "];",
  "const next = replaceById(books, 2, { pages: 400 });",
  "console.log(next.map((b) => b.pages)); // => [320, 400, 180]",
];

const xs = [1080, 1340, 1600];
const oldPages = [320, 250, 180];
const newPages = [320, 400, 180];

export default function ReplaceCall({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [2.4, 3.0, 3.0, 3.4, 3.6, 3.2]);
  const list = progress(0, 0.3, 0.8);
  const condition = progress(1, 0.3, 0.8);
  const link = progress(1, 0.8, 1.4);
  const chip = progress(1, 1.2, 1.7);
  const pickFrame = progress(2, 0.5, 1.0) * (1 - progress(4, 0, 0.3));
  const patchCard = progress(3, 0.3, 0.8);
  const value = progress(3, 0.6, 1.1);
  const toType = progress(3, 1.2, 1.8);
  const type = progress(3, 1.6, 2.1);
  const nextCard = progress(4, 0.3, 0.8);
  const nextTiles = [progress(4, 0.6, 1.0), progress(4, 0.8, 1.2), progress(4, 1.0, 1.4)];
  const nextFrame = progress(4, 1.6, 2.2);
  const result = progress(5, 0.4, 1.0);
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
          { at: beats[0].start, lines: [6] },
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [6] },
          { at: beats[4].start, lines: [6] },
          { at: beats[5].start, lines: [7] },
        ]}
        underlines={[
          { line: 6, text: "books", color: blue, from: beats[0].start + 0.3, to: beats[1].start },
          {
            line: 0,
            text: "id: number",
            color: violet,
            from: beats[1].start + 0.3,
            to: beats[2].start,
          },
          { line: 6, text: "2", color: blue, from: beats[2].start + 0.3, to: beats[3].start },
          {
            line: 6,
            text: "{ pages: 400 }",
            color: blue,
            from: beats[3].start + 0.3,
            to: beats[4].start,
          },
          { line: 6, text: "next", color: blue, from: beats[4].start + 0.3, to: beats[5].start },
          {
            line: 7,
            text: "[320, 400, 180]",
            color: blue,
            from: beats[5].start + 0.3,
          },
        ]}
      />
      <Card x={1056} y={130} width={820} height={190} title="books" opacity={list} />
      {xs.map((x, i) => (
        <Tile
          key={x}
          x={x}
          y={200}
          width={230}
          height={100}
          label={`id: ${i + 1}`}
          sub={`pages: ${oldPages[i]}`}
          tone="blue"
          opacity={list}
          frame={i === 1 ? pickFrame : 0}
        />
      ))}
      <Tile
        x={1080}
        y={340}
        width={260}
        height={60}
        fontSize={30}
        label="id: number"
        tone="grey"
        opacity={condition}
      />
      <HArrow x1={1360} x2={1430} y={370} draw={link} color={violet} />
      <Tile
        x={1450}
        y={344}
        width={252}
        height={52}
        fontSize={30}
        label="T = Book"
        tone="violet"
        opacity={chip}
      />
      <Card x={1056} y={420} width={820} height={170} title="patch" opacity={patchCard} />
      <Tile
        x={1080}
        y={485}
        width={340}
        height={80}
        fontSize={34}
        label="{ pages: 400 }"
        tone="blue"
        opacity={value}
      />
      <HArrow x1={1440} x2={1500} y={525} draw={toType} color="#0E0E10" />
      <Tile
        x={1520}
        y={485}
        width={320}
        height={80}
        fontSize={32}
        label="Partial<Book>"
        tone="violet"
        opacity={type}
      />
      <Card x={1056} y={610} width={820} height={190} title="next" opacity={nextCard} />
      {xs.map((x, i) => (
        <Tile
          key={x}
          x={x}
          y={680}
          width={230}
          height={100}
          label={`id: ${i + 1}`}
          sub={`pages: ${newPages[i]}`}
          tone="blue"
          opacity={nextTiles[i]}
          frame={i === 1 ? nextFrame : 0}
        />
      ))}
      <Tile
        x={1080}
        y={830}
        width={420}
        height={70}
        fontSize={34}
        label="[320, 400, 180]"
        tone="blue"
        opacity={result}
        frame={result}
      />
    </Canvas>
  );
}
