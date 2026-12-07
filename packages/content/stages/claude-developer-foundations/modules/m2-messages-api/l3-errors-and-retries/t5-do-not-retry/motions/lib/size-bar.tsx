import { colors, Label } from "./parts";

export const BAR = { x: 1120, width: 650 };
export const LIMIT_X = 1500;

/** 上限の縦線と、リクエストの横棒。`segments` が 1 のとき文章 + 写真に分かれる。 */
export function SizeBar({
  y,
  photos,
  length,
  split = 0,
  frame = 0,
  limit = 1,
  label = "",
  labelAmount = 0,
}: {
  y: number;
  photos: number;
  /** 0 〜 1。棒の伸び。 */
  length: number;
  split?: number;
  frame?: number;
  limit?: number;
  label?: string;
  labelAmount?: number;
}) {
  const unit = 50;
  const total = (1 + photos) * unit;
  return (
    <g>
      <g opacity={limit}>
        <path
          d={`M ${LIMIT_X} ${y - 80} V ${y + 70}`}
          stroke={colors.ink}
          strokeWidth={5}
          strokeDasharray="12 10"
        />
        <Label x={LIMIT_X} y={y - 96} text="上限" size={30} />
      </g>
      <g opacity={length > 0 ? 1 : 0}>
        <rect
          x={BAR.x}
          y={y - 35}
          width={Math.max(0, total * length)}
          height={70}
          rx={10}
          fill={colors.violet}
          opacity={1 - split}
        />
        <g opacity={split}>
          <rect x={BAR.x} y={y - 35} width={unit - 4} height={70} rx={8} fill={colors.muted} />
          {Array.from({ length: photos }, (_, i) => i + 1).map((i) => (
            <rect
              key={`photo-${i}`}
              x={BAR.x + i * unit}
              y={y - 35}
              width={unit - 4}
              height={70}
              rx={8}
              fill={colors.blue}
            />
          ))}
        </g>
      </g>
      <rect
        x={BAR.x - 8}
        y={y - 43}
        width={total + 12}
        height={86}
        rx={14}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
      <Label x={BAR.x + total / 2} y={y + 100} text={label} size={36} mono opacity={labelAmount} />
    </g>
  );
}
