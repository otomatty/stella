// 文と動きの対応 (3 つの手段 × 2 つの場面の表)
// 0 「2 つの場面に、3 つの手段を当ててみます。」表の枠 (列 A・B、行 3 つ) が出る。
// 1 「古い結果を外す手段は、場面 A に効きます。」1 行目: A に ○、B に ✕。
// 2 「定義をあとから読む手段は、場面 B に効きます。」2 行目: B に ○、A に ✕。
// 3 「キャッシュは、どちらの場面でも、枠そのものを減らしません。」3 行目: 両方 ✕。
// 4 「枠を使っているものを見て、手段を選びます。」列の見出しを囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Blk, colors, Mark, progress, Stage, useBeats } from "./lib/kit";

const COLS = [
  { x: 820, head: ["場面 A", "検索の結果が多い"] },
  { x: 1270, head: ["場面 B", "ツールの定義が多い"] },
];
const ROWS = [
  { y: 330, label: "古い結果を外す" },
  { y: 490, label: "定義をあとから読む" },
  { y: 650, label: "キャッシュする" },
];

export default function Pick({ beats }: MotionProps) {
  const at = useBeats(beats);
  const grid = progress(at(0), 0, 0.5);
  const r1 = progress(at(1), 0, 0.4);
  const r2 = progress(at(2), 0, 0.4);
  const r3 = progress(at(3), 0, 0.4);
  const head = progress(at(4), 0, 0.3);
  const rowAmounts = [r1, r2, r3];
  const marks = [
    ["ok", "ng"],
    ["ng", "ok"],
    ["ng", "ng"],
  ] as const;
  return (
    <Stage>
      {COLS.map((c) => (
        <Blk
          key={c.x}
          x={c.x}
          y={170}
          w={360}
          h={120}
          lines={c.head}
          font={30}
          amount={grid}
          focus={head}
          fill={colors.soft}
        />
      ))}
      {ROWS.map((r, i) => (
        <g key={r.label}>
          <Blk
            x={160}
            y={r.y}
            w={620}
            h={130}
            lines={[r.label]}
            font={34}
            amount={grid}
            fill={colors.gray}
          />
          {COLS.map((c, j) => (
            <g key={c.x}>
              <rect
                x={c.x}
                y={r.y}
                width={360}
                height={130}
                rx={16}
                fill={colors.soft}
                opacity={grid}
              />
              <Mark
                kind={marks[i][j]}
                x={c.x + 180}
                y={r.y + 65}
                amount={rowAmounts[i]}
                size={30}
              />
            </g>
          ))}
        </g>
      ))}
    </Stage>
  );
}
