import { Chip, colors, Fade, Focus } from "./kit";

export type RowSpec = {
  x0: number;
  y: number;
  pitch: number;
  cell: number;
  /** 前のターンまでにあるブロックの数 (紫)。残りは青。 */
  old: number;
  /** 番号を中に書くか。 */
  numbers?: boolean;
};

export const cellX = (row: RowSpec, i: number) => row.x0 + i * row.pitch;
export const cellMid = (row: RowSpec, i: number) => cellX(row, i) + row.cell / 2;

/** ブロックの列。count が小数のときは、最後のブロックが半分だけ見える。 */
export function Row({ row, count }: { row: RowSpec; count: number }) {
  const cells = Array.from({ length: Math.ceil(count) }, (_, i) => i);
  return (
    <g>
      {cells.map((i) => {
        const amount = Math.min(1, count - i);
        return (
          <Fade key={i} amount={amount}>
            <rect
              x={cellX(row, i)}
              y={row.y}
              width={row.cell}
              height={row.cell}
              rx={Math.min(10, row.cell / 4)}
              fill={i < row.old ? colors.violet : colors.blue}
            />
            {row.numbers ? (
              <text
                x={cellMid(row, i)}
                y={row.y + row.cell / 2 + 9}
                textAnchor="middle"
                fontSize={Math.min(26, row.cell * 0.6)}
                fontWeight={600}
                fill="white"
              >
                {i + 1}
              </text>
            ) : null}
          </Fade>
        );
      })}
    </g>
  );
}

/** 区切り。i 番目 (0 始まり) のブロックの下に、黒い線と札を出す。 */
export function RowFlag({
  row,
  at,
  amount,
  text = "区切り",
  shift = 0,
}: {
  row: RowSpec;
  at: number;
  amount: number;
  text?: string;
  shift?: number;
}) {
  const cx = row.x0 + at * row.pitch + row.cell / 2;
  const y = row.y + row.cell + 10;
  return (
    <Fade amount={amount}>
      <rect
        x={cx - row.cell / 2 - 4}
        y={y - 4}
        width={row.cell + 8}
        height={8}
        rx={4}
        fill={colors.ink}
      />
      <Chip
        x={cx - shift}
        y={y + 42}
        text={text}
        font={24}
        pad={18}
        h={42}
        fill={colors.ink}
        color="white"
      />
    </Fade>
  );
}

/** ブロックの上の括弧と札。 */
export function RowBracket({
  row,
  from,
  to,
  kind,
  amount,
  text,
}: {
  row: RowSpec;
  from: number;
  to: number;
  kind: "read" | "write" | "plain";
  amount: number;
  text?: string;
}) {
  const x1 = cellX(row, from);
  const x2 = cellX(row, to) + row.cell;
  const y = row.y - 16;
  const label = text ?? (kind === "read" ? "読み込み" : "書き込み");
  const tone = kind === "read" ? colors.green : colors.ink;
  return (
    <Fade amount={amount}>
      <path
        d={`M ${x1} ${y + 12} V ${y} H ${x2} V ${y + 12}`}
        fill="none"
        stroke={tone}
        strokeWidth={5}
      />
      <Chip
        x={(x1 + x2) / 2}
        y={y - 34}
        text={label}
        fill={kind === "read" ? colors.green : "white"}
        color={kind === "read" ? "white" : colors.ink}
        stroke={tone}
        pad={24}
      />
    </Fade>
  );
}

/** 指定のブロックを囲むピンクの枠。 */
export function RowRing({ row, at, amount }: { row: RowSpec; at: number; amount: number }) {
  return (
    <Focus
      x={cellX(row, at)}
      y={row.y}
      width={row.cell}
      height={row.cell}
      amount={amount}
      radius={12}
    />
  );
}
