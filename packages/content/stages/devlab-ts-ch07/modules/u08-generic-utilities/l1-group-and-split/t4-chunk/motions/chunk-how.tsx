// 文と動きの対応 (左にコード、右に図)。コードの枠は [24,180,976,273] (fontSize 26、1 行 39px)。
// 0 「コードでは、本の一覧は引数 items です。」1 行目を明るくし、items に青の下線。青い札 items と本のチップ 7 つ (1〜7) を出す。
// 1 「一段の冊数は、引数 size です。」1 行目で size に青の下線。items の札の右上に青の「size 3」が付く。
// 2 「段を入れる配列が、rows です。」2 行目を明るくし、rows に青の下線。青い札 rows が出る。
// 3 「T の配列を段にして並べるので、型は T の配列の配列です。」1・2 行目を明るくし、T[][] に紫の下線。items の札に紫の T[]、rows の札に紫の T[][]。
// 4 「添字 i は 0 から始め、size ずつ増やします。」3 行目を明るくし、i = 0 に青の下線。番号 0〜6 が出て、ピンクの印 i = 0 が 0 に付き、3 と 6 に灰色の印が出る。
// 5 「i が本の数に届くまで、繰り返します。」3 行目で i < items.length にピンクの下線。チップの下にピンクの線と「items.length は 7」。
// 6 「slice で、i から size 冊を切り出します。」4 行目を明るくし、slice(i, i + size) にピンクの下線。チップ 1〜3 をピンクの枠が囲む。
// 7 「切り出した段を、rows の末尾に加えます。」4 行目で rows.push に青の下線。1〜3 のチップが rows の最初の段へ移る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: items の札 [1044,150,832,290]、チップ [1068+114×k,222,104,80]。
// 1: 「size 3」 [1690,164,160,38]。
// 2: rows の札 [1044,470,832,380]。
// 3: items の T[] [1190,164,80,38]、rows の T[][] [1190,484,110,38]。
// 4: 印 [1068+114×k,346,104,60]。
// 5: 線 [1068,420,788,4]、文字 (右寄せ) [1600,376,256,30]。
// 6: 枠 [1062,214,350,96]。
// 7: 最初の段 [1068,526,372,88] にチップ 3 つ。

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
];

export default function ChunkHow({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.6, 1.2, 1.4, 2, 2, 1.6, 1.8, 2]);
  const items = progress(0);
  const size = progress(1);
  const rows = progress(2);
  const types = progress(3);
  const index = progress(4, 0, 0.3);
  const ghosts = progress(4, 0.5, 0.9);
  const brace = progress(5);
  const windowIn = progress(6);
  const move = progress(7, 0, 0.6);
  const windowOut = 1 - progress(7, 0, 0.4);
  const strip = progress(7, 0, 0.3);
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
          { at: beats[0].start, lines: [0] },
          { at: beats[2].start, lines: [1] },
          { at: beats[3].start, lines: [0, 1] },
          { at: beats[4].start, lines: [2] },
          { at: beats[6].start, lines: [3] },
        ]}
        underlines={[
          { line: 0, text: "items", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 0, text: "size", color: blue, from: beats[1].start, to: beats[2].start },
          { line: 1, text: "rows", color: blue, from: beats[2].start, to: beats[3].start },
          { line: 0, text: "T[][]", color: violet, from: beats[3].start, to: beats[4].start },
          { line: 1, text: "T[][]", color: violet, from: beats[3].start, to: beats[4].start },
          { line: 2, text: "i = 0", color: blue, from: beats[4].start, to: beats[5].start },
          {
            line: 2,
            text: "i < items.length",
            color: pink,
            from: beats[5].start,
            to: beats[6].start,
          },
          {
            line: 3,
            text: "items.slice(i, i + size)",
            color: pink,
            from: beats[6].start,
            to: beats[7].start,
          },
          { line: 3, text: "rows.push", color: blue, from: beats[7].start },
        ]}
      />
      <Card y={150} height={290} color={blue} title="items" opacity={items} />
      <Tag x={1190} y={164} width={80} color={violet} opacity={types}>
        T[]
      </Tag>
      <Tag x={1690} y={164} width={160} color={blue} opacity={size}>
        size 3
      </Tag>
      {[0, 1, 2, 3, 4, 5, 6].map((k) => (
        <g key={k}>
          <Chip
            x={chipX(k)}
            y={222}
            value={String(k + 1)}
            opacity={items * (k < 3 ? 1 - 0.75 * move : 1)}
          />
          <Mono x={chipX(k) + 52} y={325} size={24} fill={mute} anchor="middle" opacity={index}>
            {String(k)}
          </Mono>
        </g>
      ))}
      <Marker k={0} label="i = 0" opacity={index} />
      <Marker k={3} color={mute} opacity={ghosts} />
      <Marker k={6} color={mute} opacity={ghosts} />
      <rect x={1068} y={420} width={788} height={4} rx={2} fill={pink} opacity={brace} />
      <Label x={1856} y={392} size={24} fill={pink} anchor="end" opacity={brace}>
        items.length は 7
      </Label>
      <rect
        x={1062}
        y={214}
        width={350}
        height={96}
        rx={18}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={windowIn * windowOut}
      />
      <Card y={470} height={380} color={blue} title="rows" opacity={rows} />
      <Tag x={1190} y={484} width={110} color={violet} opacity={types}>
        T[][]
      </Tag>
      <Strip index={0} opacity={strip} />
      {[0, 1, 2].map((k) => (
        <Chip
          key={k}
          x={lerp(chipX(k), 1080 + 114 * k, move)}
          y={lerp(222, stripY[0] + 4, move)}
          value={String(k + 1)}
          opacity={move > 0 ? 1 : 0}
        />
      ))}
    </Canvas>
  );
}
