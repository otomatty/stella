// 文と動きの対応 (左にコード、右に項目名の札と、検索欄の文字の札)
// 0 「まず、本の項目名の一覧を、BOOK_KEYS として用意します。」3・4 行目を明るくし、keyof Book にすみれ色の下線。すみれ色の一覧のパネルに 4 つの札が、青の文字のパネルに札 text: string が出る。
// 1 「some は、一覧に text と同じ項目名があるかを調べます。」6 行目を明るくし、some にピンクの下線。pages の札がピンクになり、間にピンクの札「一覧から探す」が出る。
// 2 「見つかれば true、なければ false を返します。」6 行目のまま。間の札が「見つかれば true」に替わる。
// 3 「ただし、boolean を返すだけでは、text は文字列のままです。」5 行目を明るくし、boolean にピンクの下線。間の札が「text は string のまま」に替わる。
// 4 「そこで、戻り値の型を text is keyof Book に書き換えます。」5 行目が書き換わり、text is keyof Book にすみれ色の下線。間の札がすみれ色の「戻り値の型を書き換える」になる。
// 5 「true を返す分岐では、text は本の項目名として扱われます。」文字のパネルの札が text: keyof Book (すみれ色) に替わる。間の札がピンクの「true の分岐の中」になる。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,260,976,290]、1 行 39px)
// 0: 一覧のパネル [1044,200,832,220]、4 つの札 (pages は [1468,338,370,60])、文字のパネル [1044,490,832,220]、札 text: string [1068,552,370,60]。
// 1〜5: 間の札 [1204,430,512,52]。
// 5: 札 text: keyof Book [1068,552,370,60]。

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
  topY,
  useMotionTime,
  violet,
} from "./key-parts";

const lines = [
  "type Book = { id: number; title: string;",
  "  author: string; pages: number };",
  "const BOOK_KEYS: readonly (keyof Book)[] =",
  '  ["id", "title", "author", "pages"];',
  "function isBookKey(text: string): boolean {",
  "  return BOOK_KEYS.some((key) => key === text);",
  "}",
];
const guarded = "function isBookKey(text: string): text is keyof Book {";

export default function KeyGuardBuild({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [2.0, 2.2, 1.8, 2.0, 2.0, 2.2]);
  const textTag = progress(0, 0.3, 0.8);
  const keys = progress(0, 0.3, 0.8);
  const hot = progress(1, 0.2, 0.5);
  const narrowed = progress(5, 0.3, 0.8);
  // 間の札: 文 2〜6 でそれぞれ 1 枚。次の文で消える。
  const window = (i: number) => progress(i, 0.1, 0.5) * (i < 5 ? 1 - progress(i + 1, 0, 0.3) : 1);
  const bottom = cellOrigin("id", bottomY);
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
          { at: beats[0].start, lines: [2, 3] },
          { at: beats[1].start, lines: [5] },
          { at: beats[3].start, lines: [4] },
        ]}
        underlines={[
          { line: 2, text: "keyof Book", color: violet, from: beats[0].start, to: beats[1].start },
          { line: 5, text: "some", color: pink, from: beats[1].start, to: beats[3].start },
          { line: 4, text: "boolean", color: pink, from: beats[3].start, to: beats[4].start },
          { line: 4, text: "text is keyof Book", color: violet, from: beats[4].start },
        ]}
        swaps={[{ line: 4, to: guarded, at: beats[4].start }]}
      />
      <Panel top={topY} title="BOOK_KEYS" color={violet} opacity={keys} />
      {allKeys.map((name) => {
        const { x, y } = cellOrigin(name, topY);
        return (
          <Tag
            key={name}
            x={x}
            y={y}
            label={`"${name}"`}
            color={violet}
            opacity={keys}
            hot={name === "pages" ? hot * (1 - progress(2, 0.6, 1.0)) : 0}
          />
        );
      })}
      <Panel top={bottomY} title="検索欄の text" color={blue} opacity={textTag} />
      <Tag
        x={bottom.x}
        y={bottom.y}
        label="text: string"
        color={blue}
        opacity={textTag * (1 - narrowed)}
      />
      <Tag x={bottom.x} y={bottom.y} label="text: keyof Book" color={violet} opacity={narrowed} />
      <Banner text="一覧から探す" color={pink} opacity={window(1)} />
      <Banner text="見つかれば true" color={pink} opacity={window(2)} />
      <Banner text="text は string のまま" color={pink} opacity={window(3)} />
      <Banner text="戻り値の型を書き換える" color={violet} opacity={window(4)} />
      <Banner text="true の分岐の中" color={pink} opacity={window(5)} />
    </Canvas>
  );
}
