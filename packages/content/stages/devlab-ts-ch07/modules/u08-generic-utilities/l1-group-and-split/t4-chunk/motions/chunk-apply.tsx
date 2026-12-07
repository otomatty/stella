// 文と動きの対応 (左にコード、右に図)。コードの枠は [24,180,976,390] (fontSize 26、1 行 39px)。chunk-how の図を引き継ぐ。
// 0 「七冊の本と、一段の冊数 3 を渡します。」8 行目を明るくし、books と 3 に青の下線。青い札 items にチップ 7 つ、「size 3」「T = Book」、空の段 3 つ。
// 1 「i が 0 のとき、0 から 3 の手前までを切り出します。」3・4 行目を明るくし、slice(i, i + size) にピンクの下線。印 i = 0、枠が 1〜3 を囲み、チップが 1 段目へ移る。
// 2 「i が 3 のとき、次の三冊が二段目に入ります。」印と枠が 3 の位置へ進み、4・5・6 のチップが 2 段目へ移る。
// 3 「i が 6 のとき、残りは一冊だけなので、一冊の段になります。」印と枠が 6 の位置へ進み、7 のチップが 3 段目へ移る。
// 4 「三冊、三冊、一冊の、三つの段に区切れました。」9・10 行目を明るくする。各段の右に青の 3・3・1 が付き、rows の札をピンクの輪が囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: items の札 [1044,150,832,290]、rows の札 [1044,470,832,380]、段 [1068,526+100×s,372,88]。
// 1: 印 [1068,346,104,60]、枠 [1062,214,350,96]、1 段目のチップ [1080+114×k,530,104,80]。
// 2: 印 [1410,346,...]、枠 [1404,214,350,96]。
// 3: 印 [1752,346,...]、枠 [1746,214,110,96]。
// 4: 数 [1480,540+100×s,40,40]、輪 [1036,462,848,396]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Canvas,
  Card,
  Chip,
  Label,
  Marker,
  Mono,
  Strip,
  Tag,
  blue,
  chipX,
  lerp,
  mute,
  pink,
  stripY,
  useMotionTime,
  violet,
} from "./chunk-parts";

const lines = [
  "function rowsOf<T>(items: T[], size: number): T[][] {",
  "  const rows: T[][] = [];",
  "  for (let i = 0; i < items.length; i += size) {",
  "    rows.push(items.slice(i, i + size));",
  "  }",
  "  return rows;",
  "}",
  "const shelf = rowsOf(books, 3);",
  "console.log(shelf.map((row) => row.length));",
  "// => [ 3, 3, 1 ]",
];
// 切り出しの開始位置と、移った先の段
const starts = [0, 3, 6] as const;
const counts = [3, 3, 1] as const;

export default function ChunkApply({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.8, 2.2, 2, 2.6, 2]);
  const intro = progress(0);
  const cut = [progress(1, 0.4, 1), progress(2, 0.4, 1), progress(3, 0.4, 1)];
  const marker = [progress(1, 0, 0.3), progress(2, 0, 0.3), progress(3, 0, 0.3)];
  const counted = progress(4, 0, 0.4);
  const ring = progress(4, 0.4, 0.8);
  // 現在の i の位置 (ピンクの印と枠)
  const pos = starts[0] + (starts[1] - starts[0]) * marker[1] + (starts[2] - starts[1]) * marker[2];
  const shown = marker[0] * (1 - progress(4, 0, 0.3));
  const windowWidth = lerp(350, 110, marker[2]);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={180}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [7] },
          { at: beats[1].start, lines: [2, 3] },
          { at: beats[4].start, lines: [8, 9] },
        ]}
        underlines={[
          { line: 7, text: "books", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 7, text: "3", color: blue, from: beats[0].start, to: beats[1].start },
          {
            line: 3,
            text: "items.slice(i, i + size)",
            color: pink,
            from: beats[1].start,
            to: beats[4].start,
          },
        ]}
      />
      <Card y={150} height={290} color={blue} title="items" opacity={intro} />
      <Tag x={1190} y={164} width={170} color={violet} opacity={intro}>
        T = Book
      </Tag>
      <Tag x={1690} y={164} width={160} color={blue} opacity={intro}>
        size 3
      </Tag>
      {[0, 1, 2, 3, 4, 5, 6].map((k) => (
        <g key={k}>
          <Chip
            x={chipX(k)}
            y={222}
            value={String(k + 1)}
            opacity={intro * (Math.floor(k / 3) < 3 && cut[Math.floor(k / 3)] > 0 ? 0.35 : 1)}
          />
          <Mono x={chipX(k) + 52} y={325} size={24} fill={mute} anchor="middle" opacity={intro}>
            {String(k)}
          </Mono>
        </g>
      ))}
      <Marker k={0} label="i = 0" opacity={marker[0] * (1 - marker[1])} />
      <Marker k={3} label="i = 3" opacity={marker[1] * (1 - marker[2])} />
      <Marker k={6} label="i = 6" opacity={marker[2] * (1 - progress(4, 0, 0.3))} />
      <rect
        x={1062 + 114 * pos}
        y={214}
        width={windowWidth}
        height={96}
        rx={18}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={shown}
      />
      <Card y={470} height={380} color={blue} title="shelf" glow={ring} opacity={intro} />
      <Tag x={1190} y={484} width={110} color={violet} opacity={intro}>
        T[][]
      </Tag>
      {[0, 1, 2].map((s) => (
        <Strip key={s} index={s as 0 | 1 | 2} opacity={intro} />
      ))}
      {[0, 1, 2, 3, 4, 5, 6].map((k) => {
        const s = Math.floor(k / 3);
        const slot = k % 3;
        const t = cut[s];
        return (
          <Chip
            key={k}
            x={lerp(chipX(k), 1080 + 114 * slot, t)}
            y={lerp(222, stripY[s] + 4, t)}
            value={String(k + 1)}
            opacity={t > 0 ? 1 : 0}
          />
        );
      })}
      {counts.map((n, s) => (
        <g key={`row-${stripY[s]}`}>
          <Mono x={1500} y={stripY[s] + 44} size={40} fill={blue} anchor="middle" opacity={counted}>
            {String(n)}
          </Mono>
          <Label x={1530} y={stripY[s] + 44} size={30} opacity={counted}>
            冊
          </Label>
        </g>
      ))}
    </Canvas>
  );
}
