// 文と動きの対応 (左にコード、右に値の札。上が月の本、下が丘の本)
// 0 「ページ数を比べるときは、key に pages を渡します。」5 行目を明るくし、"pages" にすみれ色の下線。青の値のパネル 2 つと札 4 つずつが出る。
// 1 「月の本は 320 ページ、丘の本は 250 ページです。」3 行目を明るくする。上下の pages の札がピンクになる。
// 2 「ページ数の差は、70 になりました。」5・6 行目を明るくする。間にピンクの札「320 - 250 = 70」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,260,976,290]、1 行 39px)
// 0: 上のパネル [1044,200,832,220]、下のパネル [1044,490,832,220]。札は 2 列 × 2 行 (pages は右の列の下の行)。
// 1: pages の札 [1472,338,330,60] と [1472,628,330,60] がピンク。
// 2: 札「320 - 250 = 70」 [1204,430,512,52]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Banner,
  blue,
  bottomY,
  Canvas,
  type Field,
  hillBook,
  moonBook,
  Panel,
  pink,
  topY,
  useMotionTime,
  ValueTag,
  violet,
} from "./gap-parts";

const lines = [
  "function gap(a: Book, b: Book,",
  '  key: "id" | "pages"): number {',
  "  return a[key] - b[key];",
  "}",
  'console.log(gap(moon, hill, "pages"));',
  "// => 70",
];
const fields: Field[] = ["id", "title", "author", "pages"];

export default function GapCheck({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.4, 1.4, 1.2]);
  const panels = progress(0, 0.4, 0.9);
  const hot = progress(1, 0.2, 0.6);
  const result = progress(2, 0.3, 0.7);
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
          { at: beats[0].start, lines: [4] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [4, 5] },
        ]}
        underlines={[
          { line: 4, text: '"pages"', color: violet, from: beats[0].start, to: beats[1].start },
        ]}
      />
      <Panel top={topY} title="値 moon" color={blue} opacity={panels} />
      <Panel top={bottomY} title="値 hill" color={blue} opacity={panels} />
      {fields.map((name) => (
        <ValueTag
          key={`moon-${name}`}
          name={name}
          value={moonBook[name]}
          top={topY}
          opacity={panels}
          hot={name === "pages" ? hot : 0}
        />
      ))}
      {fields.map((name) => (
        <ValueTag
          key={`hill-${name}`}
          name={name}
          value={hillBook[name]}
          top={bottomY}
          opacity={panels}
          hot={name === "pages" ? hot : 0}
        />
      ))}
      <Banner text="320 - 250 = 70" color={pink} opacity={result} />
    </Canvas>
  );
}
