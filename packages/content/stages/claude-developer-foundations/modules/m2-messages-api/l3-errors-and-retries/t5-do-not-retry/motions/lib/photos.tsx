import { colors, Label } from "./parts";
import { Appear } from "./shared";

/** 写真の四角を並べる。中心 (x, y) の枠の中に cols 列。`keep` に入る番号だけがピンクの枠で残る。 */
export function PhotoGrid({
  x,
  y,
  count = 12,
  cols = 4,
  size = 78,
  gap = 14,
  amounts,
  keep = [],
  keepAmount = 0,
  fade = 0,
}: {
  x: number;
  y: number;
  count?: number;
  cols?: number;
  size?: number;
  gap?: number;
  amounts?: readonly number[];
  keep?: readonly number[];
  keepAmount?: number;
  fade?: number;
}) {
  const rows = Math.ceil(count / cols);
  const w = cols * size + (cols - 1) * gap;
  const h = rows * size + (rows - 1) * gap;
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const cx = x - w / 2 + (i % cols) * (size + gap) + size / 2;
        const cy = y - h / 2 + Math.floor(i / cols) * (size + gap) + size / 2;
        const kept = keep.includes(i);
        return (
          <Appear
            key={`${cx}-${cy}`}
            x={cx}
            y={cy}
            amount={amounts?.[i] ?? 1}
            opacity={kept ? 1 : 1 - fade * 0.85}
          >
            <rect
              x={-size / 2}
              y={-size / 2}
              width={size}
              height={size}
              rx={10}
              fill={colors.blue}
            />
            <circle
              cx={-size * 0.18}
              cy={-size * 0.14}
              r={size * 0.11}
              fill="white"
              opacity={0.85}
            />
            <path
              d={`M ${-size * 0.4} ${size * 0.38} L ${-size * 0.08} ${size * 0.02} L ${size * 0.12} ${size * 0.24} L ${size * 0.26} ${size * 0.08} L ${size * 0.4} ${size * 0.38} Z`}
              fill="white"
              opacity={0.85}
            />
            {kept ? (
              <rect
                x={-size / 2 - 6}
                y={-size / 2 - 6}
                width={size + 12}
                height={size + 12}
                rx={14}
                fill="none"
                stroke={colors.accent}
                strokeWidth={5}
                opacity={keepAmount}
              />
            ) : null}
          </Appear>
        );
      })}
    </g>
  );
}

export { Label };
