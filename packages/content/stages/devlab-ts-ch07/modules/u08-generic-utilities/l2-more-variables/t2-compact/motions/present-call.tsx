// 文と動きの対応 (左にコード、右に値の札)。コードの枠は [24,260,976,~230] (fontSize 26、1 行 39px)。
// 0 「空欄の混じった一覧を、present に渡します。」4・5 行目を明るくし、counted に青の下線。青い上のパネル「counted の値」と札 (moon・null・star) が出る。
// 1 「型引数を書かなくても、T は Book になります。」1 行目を明るくし、Book に紫の下線。間に紫の札「T = Book」が出る。
// 2 「空欄が除かれて、本が二冊だけ残ります。」5 行目を明るくし、下のパネル「books の値」が出る。
//   moon は同じ位置、star は右端から真ん中へ動き、null の跡は消える。
// 3 「戻り値は Book の配列なので、そのまま本として扱えます。」間の札が紫の「books は Book[]」に替わる。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 上のパネル [1044,200,832,200]、札 [1068,290,250,76]・[1334,290,250,76]・[1600,290,250,76]。
// 1: 札 [1204,414,512,52]。
// 2: 下のパネル [1044,470,832,200]、札 [1068,560,250,76]・[1334,560,250,76]。
// 3: 札 [1204,414,512,52]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Banner,
  Canvas,
  Chip,
  Panel,
  blue,
  bottomY,
  ink,
  topY,
  useMotionTime,
  violet,
} from "./compact-parts";

const lines = [
  "type Book = { id: number; title: string };",
  'const moon: Book = { id: 1, title: "月の本" };',
  'const star: Book = { id: 2, title: "星の本" };',
  "const counted = [moon, null, star];",
  "const books = present(counted);",
];

export default function PresentCall({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.4, 1.6, 1.8, 1.8]);
  const upper = progress(0, 0.3, 0.8);
  const tag = progress(1, 0.2, 0.6);
  const lower = progress(2, 0, 0.5);
  const slide = progress(2, 0.5, 1.2);
  const trace = 1 - progress(2, 0.5, 1.0);
  const final = progress(3, 0.2, 0.6);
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
          { at: beats[0].start, lines: [3, 4] },
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [4] },
        ]}
        underlines={[
          { line: 4, text: "counted", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 0, text: "Book", color: violet, from: beats[1].start, to: beats[2].start },
        ]}
      />
      <Panel top={topY} title="counted の値" color={blue} opacity={upper} />
      <Chip top={topY} slot={0} label="moon" kind="value" opacity={upper} />
      <Chip top={topY} slot={1} label="null" kind="nullish" opacity={upper} />
      <Chip top={topY} slot={2} label="star" kind="value" opacity={upper} />
      <Banner text="T = Book" color={violet} opacity={tag * (1 - final)} />
      <Banner text="books は Book[]" color={violet} opacity={final} />
      <Panel top={bottomY} title="books の値" color={ink} opacity={lower} />
      <Chip top={bottomY} slot={0} label="moon" kind="value" opacity={lower} />
      <Chip top={bottomY} slot={1} label="null" kind="nullish" opacity={lower * trace} ghost={1} />
      <g transform={`translate(${-266 * slide} 0)`}>
        <Chip top={bottomY} slot={2} label="star" kind="value" opacity={lower} />
      </g>
    </Canvas>
  );
}
