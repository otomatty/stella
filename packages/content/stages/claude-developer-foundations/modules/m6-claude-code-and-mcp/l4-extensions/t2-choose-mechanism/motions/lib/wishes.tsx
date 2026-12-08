import type { ReactNode } from "react";
import { colors, Pill } from "./parts";
import { Appear } from "./shared";

export const WISHES = [
  { kind: "date", lines: ["日付の書式を、", "どの作業でもそろえたい"] },
  { kind: "report", lines: ["報告の手順を、", "頼んだときに使いたい"] },
  { kind: "lock", lines: ["承認済みの原本を、", "編集される前に守りたい"] },
] as const;
export const WISH_Y = [350, 570, 790] as const;
const W = 980;
const H = 170;

function Icon({ kind }: { kind: "date" | "report" | "lock" }) {
  const s = { fill: "none", stroke: colors.ink, strokeWidth: 6, strokeLinejoin: "round" as const };
  if (kind === "date")
    return (
      <g {...s}>
        <rect x={-40} y={-36} width={80} height={76} rx={10} />
        <path d="M -40 -10 H 40 M -18 -50 V -28 M 18 -50 V -28" strokeLinecap="round" />
        <path d="M -20 14 H -8 M 8 14 H 20" strokeLinecap="round" />
      </g>
    );
  if (kind === "report")
    return (
      <g {...s}>
        <rect x={-34} y={-46} width={68} height={92} rx={10} />
        <path d="M -16 -18 H 16 M -16 2 H 16 M -16 22 H 4" strokeLinecap="round" />
      </g>
    );
  return (
    <g {...s}>
      <rect x={-38} y={-10} width={76} height={56} rx={10} />
      <path d="M -22 -10 V -26 A 22 22 0 0 1 22 -26 V -10" />
    </g>
  );
}

/** 希望の札。中心 x=1330。 */
export function WishCard({
  index,
  amount,
  frame = 0,
  children,
}: {
  index: number;
  amount: number;
  frame?: number;
  children?: ReactNode;
}) {
  const wish = WISHES[index];
  return (
    <Appear x={1330} y={WISH_Y[index]} amount={amount}>
      <rect
        x={-W / 2}
        y={-H / 2}
        width={W}
        height={H}
        rx={22}
        fill="white"
        stroke={colors.gray}
        strokeWidth={6}
      />
      <g transform="translate(-410 0)">
        <Icon kind={wish.kind} />
      </g>
      {wish.lines.map((line, row) => (
        <text
          key={line}
          x={-330}
          y={14 + (row - 0.5) * 56}
          fontSize={42}
          fontWeight={600}
          fill={colors.ink}
        >
          {line}
        </text>
      ))}
      <rect
        x={-W / 2 - 8}
        y={-H / 2 - 8}
        width={W + 16}
        height={H + 16}
        rx={28}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
      {children}
    </Appear>
  );
}

export { Pill };
