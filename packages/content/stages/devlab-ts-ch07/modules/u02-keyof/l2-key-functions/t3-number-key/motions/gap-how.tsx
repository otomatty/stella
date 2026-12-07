// 文と動きの対応 (左にコード、右に型の札。上のパネルは前の場面と同じ札 4 つ)
// 0 「コードでは、2 冊の本は引数 a と b です。」3 行目を明るくし、a: Book, b: Book に青の下線。
// 1 「数値の項目は、番号とページ数の二つです。」1・2 行目を明るくし、id: number と pages: number にすみれ色の下線。
//   上のパネルの title と author の札が薄くなる。
// 2 「そこで、key の型を、この二つの項目名にします。」4 行目を明るくし、keyof Book を "id" | "pages" に書き換える。
//   上のパネルの題が key の型 "id" | "pages" に替わる。
// 3 「これで key には、id か pages だけを渡せます。」4 行目のまま、"id" | "pages" にすみれ色の下線。
//   下のパネル (number の札 1 つ) が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,260,976,290]、1 行 39px)
// 0: 上のパネル [1044,200,832,220]、札 4 つ (id [1118,262,330,60]、title [1472,262,330,60]、author [1118,338,330,60]、pages [1472,338,330,60])。
// 1: title と author の札が薄い。
// 3: 下のパネル [1044,490,832,220]、number の札 [1118,552,330,60]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  bottomY,
  Canvas,
  type Field,
  Panel,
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

export default function GapHow({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.0, 1.2, 1.4, 1.4]);
  const dim = progress(1, 0.4, 0.9);
  const title = progress(2, 0.6, 1.0);
  const bottom = progress(3, 0.2, 0.7);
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
          { at: beats[0].start, lines: [2] },
          { at: beats[1].start, lines: [0, 1] },
          { at: beats[2].start, lines: [3] },
        ]}
        underlines={[
          {
            line: 2,
            text: "a: Book, b: Book",
            color: blue,
            from: beats[0].start,
            to: beats[1].start,
          },
          { line: 0, text: "id: number", color: violet, from: beats[1].start, to: beats[2].start },
          {
            line: 1,
            text: "pages: number",
            color: violet,
            from: beats[1].start,
            to: beats[2].start,
          },
          { line: 3, text: '"id" | "pages"', color: violet, from: beats[2].start + 0.9 },
        ]}
        swaps={[{ line: 3, to: '  key: "id" | "pages"): number {', at: beats[2].start + 0.5 }]}
      />
      <Panel
        top={topY}
        title="key の型 keyof Book"
        nextTitle={'key の型 "id" | "pages"'}
        swap={title}
        color={violet}
      />
      {fields.map((name) => (
        <TypeTag
          key={name}
          name={name}
          top={topY}
          dim={name === "title" || name === "author" ? dim : 0}
        />
      ))}
      <Panel top={bottomY} title="a[key] の値の型" color={violet} opacity={bottom} />
      <TypeChip text="number" slot={0} top={bottomY} opacity={bottom} />
    </Canvas>
  );
}
