// 文と動きの対応 (同じ表に、夜間の集計の条件を当てる)
// 0 「ループの運用を任せたいなら、Managed Agents です。」「運用を任せる」の行に、Agent SDK の✕、Managed Agents 2 列の○。
// 1 「ツールを社内で動かせるのは、Agent SDK と自社のサンドボックスです。」「ツールは社内」の行に、○✕○。
// 2 「両方を満たすのは、自社のサンドボックスの Managed Agents だけです。」「両方を満たす」の行に✕✕○。自社のサンドボックスの列をピンクの枠で囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Cross, Frame, Ring } from "./lib/parts";
import { COLS, COL_W, Header, RowLabel } from "./lib/table";
import { progress, Stage, useBeats } from "./lib/shared";

const rows = [
  { y: 500, label: "運用を任せる", marks: [false, true, true] },
  { y: 660, label: "ツールは社内", marks: [true, false, true] },
  { y: 820, label: "両方を満たす", marks: [false, false, true] },
];

export default function Conditions({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 4.4, 4.4]);
  return (
    <Stage>
      {[0, 1, 2].map((i) => (
        <Header key={i} i={i} y={360} />
      ))}
      {rows.map((row, r) => (
        <g key={row.label}>
          <RowLabel y={row.y} text={row.label} amount={progress(at(r), 0, 0.4)} />
          {row.marks.map((ok, i) =>
            ok ? (
              <Ring
                key={COLS[i]}
                x={COLS[i]}
                y={row.y}
                r={30}
                amount={progress(at(r), 0.5 + i * 0.4, 0.3)}
              />
            ) : (
              <Cross
                key={COLS[i]}
                x={COLS[i]}
                y={row.y}
                size={24}
                amount={progress(at(r), 0.5 + i * 0.4, 0.3)}
              />
            ),
          )}
        </g>
      ))}
      <Frame
        x={COLS[2] - COL_W / 2}
        y={312}
        width={COL_W}
        height={560}
        amount={progress(at(2), 1.8, 0.4)}
        rx={22}
      />
    </Stage>
  );
}
