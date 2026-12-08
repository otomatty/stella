// 文と動きの対応 (左にコード、右にキーの札)
// 0 「Object.keys で、plan のキーを取り出して順に回します。」7 行目を明るくし、Object.keys(plan) に灰色の下線。灰色の上のパネルが出て、札 3 つ「key」が並ぶ。
// 1 「Object.keys が返すのは、文字列の配列です。」7 行目のまま。札 3 つが「key: string」に替わる。
// 2 「plan のキーは、三つのジャンルだけです。」2 行目を明るくする。青の下のパネルが出る。すみれ色のキーの札 (picture・novel・guide) と、青の値の札 (string[]) が 3 つずつ並ぶ。
// 3 「文字列の key は、plan にないキーかもしれません。」8 行目を明るくし、plan[key] にピンクの下線。間にピンクの札「三つとは限らない」が出る。
// 4 「存在しないキーを読む書き方は、コンパイルエラーになります。」8 行目の右端にピンクの ✕。間の札がピンクの「コンパイルエラー」に替わる。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,230,976,407]、1 行 39px)
// 0: 上のパネル [1044,200,832,150]、札 [1068,262,250,60]・[1334,262,250,60]・[1600,262,250,60]。
// 2: 下のパネル [1044,440,832,220]、キーの札 y=502、値の札 y=578。
// 3: 札「三つとは限らない」 [1204,372,512,52]。
// 4: ✕ [938,536,28,28]、札「コンパイルエラー」 [1204,372,512,52]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Banner,
  blue,
  bottomHeight,
  bottomY,
  Canvas,
  Cell,
  Cross,
  type Genre,
  genres,
  grey,
  keyCellY,
  Panel,
  pink,
  topCellY,
  topHeight,
  topY,
  useMotionTime,
  valueCellY,
  violet,
} from "./key-parts";

const lines = [
  'type Genre = "picture" | "novel" | "guide";',
  "type ShelfPlan = Record<Genre, string[]>;",
  "const plan: ShelfPlan = {",
  '  picture: ["雨の日", "くま"], novel: ["月の本"],',
  '  guide: ["地図", "川", "森"],',
  "};",
  "for (const key of Object.keys(plan)) {",
  "  console.log(plan[key].length);",
  "}",
];

export default function KeysAreStrings({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [2.4, 1.8, 1.8, 2.0, 2.2]);
  const top = progress(0, 0.3, 0.8);
  const asString = progress(1, 0.2, 0.4);
  const bottom = progress(2, 0.3, 0.8);
  const unsure = progress(3, 0.2, 0.6);
  const broken = progress(4, 0.2, 0.6);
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
          { at: -0.3, lines: [6] },
          { at: beats[2].start, lines: [0, 1] },
          { at: beats[3].start, lines: [7] },
        ]}
        underlines={[
          {
            line: 6,
            text: "Object.keys(plan)",
            color: grey,
            from: beats[0].start,
            to: beats[2].start,
          },
          { line: 7, text: "plan[key]", color: pink, from: beats[3].start },
        ]}
      />
      <Panel top={topY} height={topHeight} title="Object.keys(plan)" color={grey} opacity={top} />
      {genres.map((g: Genre, i) => (
        <Cell
          key={g}
          col={i}
          y={topCellY}
          text={asString > 0.5 ? "key: string" : "key"}
          color={grey}
          opacity={top}
        />
      ))}
      <Panel
        top={bottomY}
        height={bottomHeight}
        title="plan: ShelfPlan"
        color={blue}
        opacity={bottom}
      />
      {genres.map((g: Genre, i) => (
        <g key={g}>
          <Cell col={i} y={keyCellY} text={g} color={violet} opacity={bottom} />
          <Cell col={i} y={valueCellY} text="string[]" color={blue} opacity={bottom} />
        </g>
      ))}
      <Banner text="三つとは限らない" color={pink} opacity={unsure * (1 - broken)} />
      <Banner text="コンパイルエラー" color={pink} opacity={broken} />
      <Cross x={952} y={550} opacity={broken} />
    </Canvas>
  );
}
