import { Chip, colors, Fade, Focus, widthOf } from "./kit";

export const BLOCK_W = 360;

type BlockDef = {
  id: "tools" | "guide" | "policy" | "question";
  label: string;
  y: number;
  h: number;
  fill: string;
  color: string;
  stroke: string;
};

// 先頭から、ツール・指示・規則・質問の順 (tools → system → messages)。
export const BLOCKS: readonly BlockDef[] = [
  {
    id: "tools",
    label: "ツール",
    y: 190,
    h: 96,
    fill: colors.soft,
    color: colors.ink,
    stroke: colors.gray,
  },
  {
    id: "guide",
    label: "指示",
    y: 298,
    h: 128,
    fill: colors.violet,
    color: "white",
    stroke: colors.violet,
  },
  {
    id: "policy",
    label: "返品の規則",
    y: 438,
    h: 160,
    fill: colors.blue,
    color: "white",
    stroke: colors.blue,
  },
  {
    id: "question",
    label: "お客さまの質問",
    y: 610,
    h: 96,
    fill: "white",
    color: colors.ink,
    stroke: colors.gray,
  },
];
export const bottomOf = (i: number) => BLOCKS[i].y + BLOCKS[i].h;
export const midOf = (i: number) => BLOCKS[i].y + BLOCKS[i].h / 2;
/** 区切りの線の高さ。ブロックの下端と次のブロックの上端の間。 */
export const boundary = (i: number) => bottomOf(i) + 6;

/** 4 つのブロックの積み重ね。x0 は左端。 */
export function Stack({
  x0,
  amounts,
  changed = 0,
  focus = [0, 0, 0, 0],
  dim = [1, 1, 1, 1],
}: {
  x0: number;
  amounts: readonly number[];
  changed?: number;
  focus?: readonly number[];
  dim?: readonly number[];
}) {
  return (
    <g>
      {BLOCKS.map((block, i) => (
        <Fade key={block.id} amount={amounts[i] * dim[i]}>
          <rect
            x={x0}
            y={block.y}
            width={BLOCK_W}
            height={block.h}
            rx={16}
            fill={block.fill}
            stroke={block.stroke}
            strokeWidth={4}
          />
          <text x={x0 + 28} y={midOf(i) + 12} fontSize={34} fontWeight={600} fill={block.color}>
            {block.label}
          </text>
          <Focus
            x={x0}
            y={block.y}
            width={BLOCK_W}
            height={block.h}
            amount={focus[i]}
            radius={20}
          />
        </Fade>
      ))}
      <Chip
        x={x0 + BLOCK_W - 24 - (widthOf("更新", 26) + 36) / 2}
        y={midOf(2)}
        text="更新"
        font={26}
        pad={18}
        h={42}
        fill="white"
        stroke={colors.ink}
        amount={changed}
      />
    </g>
  );
}

/** 区切りの線。i 番目のブロックの終わりに引く。 */
export function Flag({ x0, at, amount }: { x0: number; at: number; amount: number }) {
  const y = boundary(at);
  return (
    <Fade amount={amount}>
      <rect x={x0 - 10} y={y - 4} width={BLOCK_W + 20} height={8} rx={4} fill={colors.ink} />
      <Chip
        x={x0 - 80}
        y={y}
        text="区切り"
        font={26}
        pad={20}
        h={44}
        fill={colors.ink}
        color="white"
        stroke={colors.ink}
      />
    </Fade>
  );
}

/** 右側の括弧と札。読み込みは緑、書き込みは黒の枠。 */
export function Bracket({
  x0,
  from,
  to,
  kind,
  amount,
  focus = 0,
}: {
  x0: number;
  from: number;
  to: number;
  kind: "read" | "write";
  amount: number;
  focus?: number;
}) {
  const x = x0 + BLOCK_W + 34;
  const y1 = BLOCKS[from].y + 4;
  const y2 = bottomOf(to) - 4;
  const read = kind === "read";
  const text = read ? "読み込み" : "書き込み";
  const tone = read ? colors.green : colors.ink;
  const w = widthOf(text, 28) + 48;
  return (
    <Fade amount={amount}>
      <path d={`M ${x} ${y1} h 14 V ${y2} h -14`} fill="none" stroke={tone} strokeWidth={5} />
      <Chip
        x={x + 34 + w / 2}
        y={(y1 + y2) / 2}
        text={text}
        fill={read ? colors.green : "white"}
        color={read ? "white" : colors.ink}
        stroke={tone}
      />
      <Focus x={x + 34} y={(y1 + y2) / 2 - 24} width={w} height={48} amount={focus} radius={26} />
    </Fade>
  );
}
