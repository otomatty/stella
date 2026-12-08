import type { ReactNode } from "react";
import { colors, Txt } from "./parts";
import { Appear } from "./shared";

/** ブラウザー風の窓。原点は窓の中心。サイドバーの項目 hi を強調する。 */
export function DocWindow({
  x,
  y,
  w,
  h,
  address,
  side,
  hi = -1,
  hiAmount = 1,
  amount = 1,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  address: string;
  side: readonly string[];
  hi?: number;
  hiAmount?: number;
  amount?: number;
  children?: ReactNode;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={20}
        fill="white"
        stroke={colors.blue}
        strokeWidth={5}
      />
      <rect x={-w / 2} y={-h / 2} width={w} height={64} rx={20} fill={colors.blue} />
      <rect x={-w / 2} y={-h / 2 + 40} width={w} height={24} fill={colors.blue} />
      <Txt x={-w / 2 + 30} y={-h / 2 + 42} size={28} color="white" anchor="start">
        {address}
      </Txt>
      <rect x={-w / 2 + 4} y={-h / 2 + 64} width={420} height={h - 68} fill={colors.soft} />
      {side.map((item, i) => (
        <g key={item}>
          {i === hi ? (
            <rect
              x={-w / 2 + 16}
              y={-h / 2 + 92 + i * 84}
              width={396}
              height={68}
              rx={12}
              fill="white"
              stroke={colors.accent}
              strokeWidth={5}
              opacity={hiAmount}
            />
          ) : null}
          <Txt
            x={-w / 2 + 40}
            y={-h / 2 + 138 + i * 84}
            size={30}
            anchor="start"
            weight={i === hi ? 700 : 500}
          >
            {item}
          </Txt>
        </g>
      ))}
      <g transform={`translate(${-w / 2 + 420} ${-h / 2 + 64})`}>{children}</g>
    </Appear>
  );
}
