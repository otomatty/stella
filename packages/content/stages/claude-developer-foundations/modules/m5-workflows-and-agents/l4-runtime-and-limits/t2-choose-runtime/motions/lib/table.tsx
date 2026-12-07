import { Appear } from "./shared";
import { Frame, colors } from "./parts";

export const COLS = [660, 1100, 1540];
export const COL_W = 400;
export const headers = [
  { main: "Agent SDK", sub: "" },
  { main: "Managed Agents", sub: "クラウド環境" },
  { main: "Managed Agents", sub: "自社のサンドボックス" },
];

/** 列の見出し。x は列の中心。 */
export function Header({
  i,
  y,
  amount = 1,
  frame = 0,
}: {
  i: number;
  y: number;
  amount?: number;
  frame?: number;
}) {
  const h = headers[i];
  return (
    <Appear x={COLS[i]} y={y} amount={amount}>
      <text
        textAnchor="middle"
        y={h.sub ? -6 : 14}
        fontSize={34}
        fontWeight={700}
        fill={colors.ink}
      >
        {h.main}
      </text>
      {h.sub ? (
        <text textAnchor="middle" y={36} fontSize={28} fill={colors.ink}>
          {h.sub}
        </text>
      ) : null}
      <Frame x={-COL_W / 2} y={-48} width={COL_W} height={100} amount={frame} />
    </Appear>
  );
}

/** 運用する側を表す札。owner は own (自社) か anthropic。 */
export function Cell({
  i,
  y,
  owner,
  amount = 1,
  frame = 0,
}: {
  i: number;
  y: number;
  owner: "own" | "anthropic";
  amount?: number;
  frame?: number;
}) {
  const color = owner === "own" ? colors.own : colors.anthropic;
  return (
    <Appear x={COLS[i]} y={y} amount={amount}>
      <rect x={-COL_W / 2 + 20} y={-46} width={COL_W - 40} height={92} rx={18} fill={color} />
      <text textAnchor="middle" y={12} fontSize={34} fontWeight={600} fill="white">
        {owner === "own" ? "自社" : "Anthropic"}
      </text>
      <Frame x={-COL_W / 2 + 8} y={-58} width={COL_W - 16} height={116} amount={frame} rx={22} />
    </Appear>
  );
}

export function RowLabel({ y, text, amount = 1 }: { y: number; text: string; amount?: number }) {
  return (
    <Appear x={400} y={y} amount={amount}>
      <text textAnchor="end" y={12} fontSize={32} fontWeight={600} fill={colors.ink}>
        {text}
      </text>
    </Appear>
  );
}
