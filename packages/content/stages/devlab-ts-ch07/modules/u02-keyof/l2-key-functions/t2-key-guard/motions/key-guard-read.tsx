// 文と動きの対応 (左にコード、右に項目名の札と、読んだ値の札)
// 0 「if の中では、book[text] と書いて、項目を読めます。」2・3 行目を明るくし、book[text] にすみれ色の下線。すみれ色の型のパネルに 4 つの札が出る。
// 1 「"pages" を渡すと、ページ数の 320 が返ります。」7 行目を明るくする。型のパネルの pages の札がピンクになり、青の値のパネルに札 "pages" → 320 が出る。
// 2 「"isbn" は本の項目名ではないので、undefined が返ります。」8 行目を明るくする。値のパネルに札 "isbn" → undefined (ピンクの破線) が出る。pages の札は元に戻る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,230,976,350]、1 行 39px)
// 0: 型のパネル [1044,200,832,220]、4 つの札。
// 1: 値のパネル [1044,490,832,220]、札 [1068,552,370,60]。
// 2: 札 [1468,552,370,60]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  allKeys,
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
  "function readField(text: string) {",
  "  if (isBookKey(text)) {",
  "    return book[text];",
  "  }",
  "  return undefined;",
  "}",
  'console.log(readField("pages")); // 320',
  'console.log(readField("isbn")); // undefined',
];

export default function KeyGuardRead({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [2.2, 2.2, 2.6]);
  const types = progress(0, 0.3, 0.8);
  const hot = progress(1, 0.1, 0.4) * (1 - progress(2, 0, 0.3));
  const first = progress(1, 0.4, 0.9);
  const second = progress(2, 0.4, 0.9);
  const slotA = cellOrigin("id", bottomY);
  const slotB = cellOrigin("title", bottomY);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={230}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1, 2] },
          { at: beats[1].start, lines: [6] },
          { at: beats[2].start, lines: [7] },
        ]}
        underlines={[
          { line: 2, text: "book[text]", color: violet, from: beats[0].start, to: beats[1].start },
        ]}
      />
      <Panel top={topY} title="if の中の text: keyof Book" color={violet} opacity={types} />
      {allKeys.map((name) => (
        <TypeTag
          key={name}
          name={name}
          top={topY}
          opacity={types}
          hot={name === "pages" ? hot : 0}
        />
      ))}
      <Panel top={bottomY} title="読んだ値" color={blue} opacity={first} />
      <Tag x={slotA.x} y={slotA.y} label={'"pages" → 320'} color={blue} opacity={first} />
      <Tag
        x={slotB.x}
        y={slotB.y}
        label={'"isbn" → undefined'}
        color={pink}
        opacity={second}
        ghost
      />
    </Canvas>
  );
}
