// 文と動きの対応 (左にコード、右に型の札)。コードは 6 行で、前の場面の問いのあとに間違う書き方を見せる。
// 0 「引数 key の型は、keyof Book にしてみます。」4 行目を明るくし、keyof Book にすみれ色の下線。すみれ色の型のパネルと札 4 つが出る。
// 1 「本体では、a と b の key の値を、引き算します。」5 行目を明るくし、a[key] - b[key] に青の下線。
// 2 「ところが、このコードはコンパイルエラーになります。」下線がピンクに変わる。下のパネル (number と string の札) とピンクの札「コンパイルエラー」が出る。
// 3 「key が title なら、値は文字列になるからです。」4 行目を明るくする。title と author の札と、下の string の札がピンクになる。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,260,976,290]、1 行 39px)
// 0: 上のパネル [1044,200,832,220]、札 4 つ (id [1118,262,330,60]、title [1472,262,330,60]、author [1118,338,330,60]、pages [1472,338,330,60])。
// 2: 下のパネル [1044,490,832,220]、札 2 つ ([1118,552,330,60]、[1472,552,330,60])、札「コンパイルエラー」 [1204,430,512,52]。
// 3: title と author の札、下の string の札 [1472,552,330,60] がピンク。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Banner,
  bottomY,
  blue,
  Canvas,
  type Field,
  Panel,
  pink,
  TypeChip,
  TypeTag,
  topY,
  useMotionTime,
  violet,
} from "./gap-parts";

const lines = [
  "type Book = { id: number; title: string;",
  "  author: string; pages: number };",
  "function gap(a: Book, b: Book,",
  "  key: keyof Book): number {",
  "  return a[key] - b[key];",
  "}",
];
const fields: Field[] = ["id", "title", "author", "pages"];

export default function GapWrong({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.0, 1.0, 1.2, 1.2]);
  const top = progress(0, 0.3, 0.8);
  const bottom = progress(2, 0.2, 0.7);
  const error = progress(2, 0.5, 0.9);
  const hot = progress(3, 0.1, 0.5);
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
          { at: beats[0].start, lines: [3] },
          { at: beats[1].start, lines: [4] },
          { at: beats[3].start, lines: [3] },
        ]}
        underlines={[
          { line: 3, text: "keyof Book", color: violet, from: beats[0].start },
          {
            line: 4,
            text: "a[key] - b[key]",
            color: blue,
            from: beats[1].start,
            to: beats[2].start,
          },
          {
            line: 4,
            text: "a[key] - b[key]",
            color: pink,
            from: beats[2].start,
            to: beats[3].start,
          },
        ]}
      />
      <Panel top={topY} title="key の型 keyof Book" color={violet} opacity={top} />
      {fields.map((name) => (
        <TypeTag
          key={name}
          name={name}
          top={topY}
          opacity={top}
          hot={name === "title" || name === "author" ? hot : 0}
        />
      ))}
      <Panel top={bottomY} title="a[key] の値の型" color={violet} opacity={bottom} />
      <TypeChip text="number" slot={0} top={bottomY} opacity={bottom} />
      <TypeChip text="string" slot={1} top={bottomY} opacity={bottom} hot={hot} />
      <Banner text="コンパイルエラー" color={pink} opacity={error} />
    </Canvas>
  );
}
