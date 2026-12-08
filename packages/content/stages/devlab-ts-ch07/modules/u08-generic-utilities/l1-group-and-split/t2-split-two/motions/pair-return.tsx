// 文と動きの対応 (左にコード、右に図)。コードの枠は [24,180,976,351] (fontSize 26、1 行 39px)。
// 0 「コードでは、本の一覧は引数 items です。」2 行目を明るくし、items に青の下線。青い札 items と、本のチップ 3 つ (320・250・410) を出す。
// 1 「条件に合う本は matched、合わない本は rest に集めます。」5〜7 行目を明るくし、matched と rest に青の下線。
//   空の箱 2 つ (matched と rest の名前つき) が出る。
// 2 「この二つを、角かっこに並べて返します。」8 行目を明るくし、箱 2 つを黒い札「戻り値」が囲み、「一つ目」「二つ目」が付く。
// 3 「戻り値の型は、T の配列を二つ並べたタプルです。」4 行目を明るくし、[T[], T[]] に紫の下線。箱の下の隅に紫の T[] が付く。
// 4 「どちらも同じ T なので、入れた本の型のまま返ります。」2・4 行目を明るくし、T に紫の下線。items の札にも紫の T[] が付き、3 つの T[] をピンクの輪で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: items の札 [1044,150,832,190]、チップ [1068,222,150,80]・[1238,222,150,80]・[1408,222,150,80]。
// 1: 0 に箱 [1068,460,388,220]・[1464,460,388,220]。
// 2: 1 に戻り値の札 [1044,400,832,300]。
// 3: 2 に T[] の札 [1326,632,110,38]・[1722,632,110,38]。
// 4: 3 に items の T[] [1190,164,110,38] とピンクの輪 3 つ。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Box,
  Canvas,
  Card,
  Chip,
  Label,
  Tag,
  blue,
  boxY,
  ink,
  pink,
  useMotionTime,
  violet,
} from "./split-parts";

const lines = [
  "function twoPiles<T>(",
  "  items: readonly T[],",
  "  predicate: (item: T) => boolean,",
  "): [T[], T[]] {",
  "  const matched: T[] = [];",
  "  const rest: T[] = [];",
  "  // 本を 1 冊ずつ、matched か rest に入れる",
  "  return [matched, rest];",
  "}",
];
const pages = ["320", "250", "410"] as const;

function Ring({
  x,
  y,
  w,
  h,
  opacity,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  opacity: number;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={12}
      fill="none"
      stroke={pink}
      strokeWidth={5}
      opacity={opacity}
    />
  );
}

export default function PairReturn({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.2, 1.8, 1.4, 1.4, 1.6]);
  const items = progress(0);
  const boxes = progress(1);
  const frame = progress(2);
  const types = progress(3);
  const itemType = progress(4);
  const ring = progress(4, 0.3, 0.7);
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
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [4, 5, 6] },
          { at: beats[2].start, lines: [7] },
          { at: beats[3].start, lines: [3] },
          { at: beats[4].start, lines: [1, 3] },
        ]}
        underlines={[
          { line: 1, text: "items", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 4, text: "matched", color: blue, from: beats[1].start, to: beats[2].start },
          { line: 5, text: "rest", color: blue, from: beats[1].start, to: beats[2].start },
          { line: 3, text: "[T[], T[]]", color: violet, from: beats[3].start, to: beats[4].start },
          { line: 1, text: "T", nth: 1, color: violet, from: beats[4].start },
          { line: 3, text: "T", nth: 1, color: violet, from: beats[4].start },
          { line: 3, text: "T", nth: 2, color: violet, from: beats[4].start },
        ]}
      />
      <Card y={150} height={190} color={blue} title="items" opacity={items} />
      {pages.map((value, index) => (
        <Chip key={value} x={1068 + 170 * index} y={222} value={value} opacity={items} />
      ))}
      <Tag x={1190} y={164} width={110} color={violet} opacity={itemType}>
        T[]
      </Tag>
      <Card y={400} height={300} color={ink} title="戻り値" opacity={frame} />
      <Box index={0} name="matched" opacity={boxes} dashed />
      <Box index={1} name="rest" opacity={boxes} dashed />
      <Label x={1068 + 388 - 20} y={boxY + 30} anchor="end" opacity={frame}>
        一つ目
      </Label>
      <Label x={1464 + 388 - 20} y={boxY + 30} anchor="end" opacity={frame}>
        二つ目
      </Label>
      <Tag x={1326} y={632} width={110} color={violet} opacity={types}>
        T[]
      </Tag>
      <Tag x={1722} y={632} width={110} color={violet} opacity={types}>
        T[]
      </Tag>
      <Ring x={1182} y={158} w={126} h={50} opacity={ring} />
      <Ring x={1318} y={626} w={126} h={50} opacity={ring} />
      <Ring x={1714} y={626} w={126} h={50} opacity={ring} />
    </Canvas>
  );
}
