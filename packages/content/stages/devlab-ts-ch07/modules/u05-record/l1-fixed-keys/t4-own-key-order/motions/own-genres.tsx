// 文と動きの対応 (左にコード、右にキーの札。ジャンルは「すみれ色」、plan は「青」)
// 0 「コードでは、配架予定は plan です。」3 行目を明るくし、plan に青の下線。青の下のパネルが出る。すみれ色のキーの札 3 つと、青の値の札 3 つ。
// 1 「ジャンルの順を、配列 GENRES に自分で書きます。」4・5 行目を書き入れる。すみれ色の上のパネル「GENRES」が出て、札 3 つ (picture・novel・guide) が左から並ぶ。
// 2 「配列の型は、Genre の読み取り専用の配列にします。」4 行目の readonly Genre[] にすみれ色の下線。上のパネルの題が「GENRES: readonly Genre[]」になる。
// 3 「for-of 文で、GENRES から 1 つずつ取り出します。」6・8 行目を書き入れ、6 行目を明るくする。上の picture の札にピンクの枠。
// 4 「取り出した genre は、三つのジャンルのどれかです。」6 行目の genre にすみれ色の下線。間にすみれ色の札「genre: Genre」が出る。
// 5 「plan を genre で読むと、その棚の題名の配列が出ます。」7 行目を書き入れ、plan[genre] にピンクの下線。ピンクの矢印が下へ伸び、下の picture の札 2 枚をピンクの枠が囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,230,976,368]、1 行 39px)
// 0: 下のパネル [1044,440,832,220]、キーの札 y=502、値の札 y=578。
// 1: 上のパネル [1044,200,832,150]、札 y=262。
// 3: 上の picture の枠 [1062,256,262,72]。
// 4: 札「genre: Genre」 [1330,372,360,52]。
// 5: 矢印 [1193,330,0,102]、下の枠 [1062,496,262,148]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Banner,
  blue,
  bottomHeight,
  bottomY,
  Canvas,
  Cell,
  type Genre,
  genres,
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
  "// plan: ShelfPlan (前と同じ値)",
  "",
  "",
  "",
  "",
  "",
];

export default function OwnGenres({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.4, 1.8, 2.2, 2.4, 2.0, 2.4]);
  const bottom = progress(0, 0.3, 0.8);
  const top = progress(1, 0.5, 1.0);
  const typed = time >= beats[2].start + 0.2;
  const picked = progress(3, 0.3, 0.6);
  const pill = progress(4, 0.3, 0.7);
  const arrow = progress(5, 0.3, 0.7);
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
          { at: -0.3, lines: [2] },
          { at: beats[1].start, lines: [3, 4] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [5] },
          { at: beats[5].start, lines: [6] },
        ]}
        swaps={[
          { line: 3, to: "const GENRES: readonly Genre[] =", at: beats[1].start + 0.2 },
          { line: 4, to: '  ["picture", "novel", "guide"];', at: beats[1].start + 0.2 },
          { line: 5, to: "for (const genre of GENRES) {", at: beats[3].start + 0.2 },
          { line: 7, to: "}", at: beats[3].start + 0.2 },
          { line: 6, to: "  console.log(plan[genre].length);", at: beats[5].start + 0.2 },
        ]}
        underlines={[
          { line: 2, text: "plan", color: blue, from: beats[0].start, to: beats[1].start },
          {
            line: 3,
            text: "readonly Genre[]",
            color: violet,
            from: beats[2].start + 0.3,
            to: beats[3].start,
          },
          {
            line: 5,
            text: "GENRES",
            color: violet,
            from: beats[3].start + 0.5,
            to: beats[4].start,
          },
          { line: 5, text: "genre", color: violet, from: beats[4].start, to: beats[5].start },
          { line: 6, text: "plan[genre]", color: pink, from: beats[5].start + 0.3 },
        ]}
      />
      <Panel
        top={topY}
        height={topHeight}
        title={typed ? "GENRES: readonly Genre[]" : "GENRES"}
        color={violet}
        opacity={top}
      />
      {genres.map((g: Genre, i) => (
        <Cell
          key={g}
          col={i}
          y={topCellY}
          text={g}
          color={violet}
          opacity={top}
          hot={i === 0 ? picked : 0}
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
      <Banner text="genre: Genre" color={violet} opacity={pill} x={1330} width={360} />
      <g opacity={arrow} fill="none" stroke={pink} strokeWidth={6} strokeLinecap="round">
        <path d="M1193 334 V428 M1176 412 L1193 430 L1210 412" strokeLinejoin="round" />
        <rect x={1062} y={496} width={262} height={148} rx={18} />
      </g>
    </Canvas>
  );
}
