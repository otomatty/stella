// 文と動きの対応 (左にフォルダー図、右に読み込み済みの約束)
// 0 「起動した場所の下に、orders フォルダーの CLAUDE.md もあります。」フォルダー図が出る。右に「読み込み済み」と 2 枚の札 (青・灰色)。
// 1 「このファイルは、起動のときには読み込まれません。」orders の CLAUDE.md の行を薄くする。右に空の破線の枠と赤の✕。
// 2 「orders の中のファイルを読んだり編集したりすると、加わります。」refund.ts の行をピンクの枠で囲む。破線の枠が青の札になる。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, Cross, Label, TREE_ROW, TreeRow } from "./lib/parts";
import { Board, colors, widthOf } from "./lib/shared";

const TX = 120;
const TY = 340;
const ROWS = [
  { d: 0, n: "order-support/", dir: true },
  { d: 1, n: "CLAUDE.md", f: colors.blue },
  { d: 1, n: "CLAUDE.local.md", f: colors.muted },
  { d: 1, n: "orders/", dir: true },
  { d: 2, n: "CLAUDE.md", f: colors.blue },
  { d: 2, n: "refund.ts" },
] as const;
const SLOT = { x: 1480, y: 640 };

export default function LaunchDir({ beats }: MotionProps) {
  return (
    <Board
      beats={beats}
      items={[
        ...ROWS.map((r, i) => ({
          show: 0,
          delay: i * 0.08,
          dim: i === 4 ? { from: 1, to: 2, level: 0.35 } : undefined,
          ring:
            i === 5
              ? {
                  box: [
                    TX + r.d * 40 + 34,
                    TY + i * TREE_ROW + 5,
                    widthOf(r.n, 28) + 20,
                    40,
                  ] as const,
                  from: 2,
                }
              : undefined,
          children: (
            <TreeRow
              x={TX}
              y={TY + i * TREE_ROW}
              depth={r.d}
              name={r.n}
              dir={"dir" in r}
              fill={"f" in r ? r.f : undefined}
            />
          ),
        })),
        {
          show: 0,
          children: (
            <g>
              <Label
                x={1480}
                y={350}
                text="読み込み済み"
                anchor="middle"
                color={colors.muted}
                font={30}
              />
              <Chip x={1480} y={440} text="CLAUDE.md" fill={colors.blue} mono font={28} />
              <Chip x={1480} y={530} text="CLAUDE.local.md" fill={colors.muted} mono font={28} />
            </g>
          ),
        },
        {
          show: 1,
          hide: 2,
          children: (
            <g>
              <rect
                x={SLOT.x - 230}
                y={SLOT.y - 36}
                width={460}
                height={72}
                rx={18}
                fill="none"
                stroke={colors.gray}
                strokeWidth={5}
                strokeDasharray="14 10"
              />
              <Cross x={SLOT.x} y={SLOT.y} s={20} />
            </g>
          ),
        },
        {
          show: 2,
          children: (
            <g>
              <Arrow from={[760, TY + 5.5 * TREE_ROW]} to={[1230, SLOT.y]} color={colors.blue} />
              <Chip x={SLOT.x} y={SLOT.y} text="orders の CLAUDE.md" fill={colors.blue} font={28} />
            </g>
          ),
        },
      ]}
    />
  );
}
