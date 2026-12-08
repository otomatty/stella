import { Appear } from "./shared";
import { colors } from "./parts";

/** ターンの列。count 個目まで順に出る (小数で途中)。limit 個目の右に赤い線を引く。 */
export function TurnRow({
  x,
  y,
  total = 10,
  pill = 62,
  gap = 8,
  count = total,
  limit = -1,
  limitAmount = 0,
  label = "ターン",
  frame = 0,
  note = "",
  noteAmount = 0,
}: {
  x: number;
  y: number;
  total?: number;
  pill?: number;
  gap?: number;
  count?: number;
  limit?: number;
  limitAmount?: number;
  label?: string;
  frame?: number;
  note?: string;
  noteAmount?: number;
}) {
  const width = total * pill + (total - 1) * gap;
  const lineX = limit >= 0 ? x + limit * (pill + gap) - gap / 2 : 0;
  return (
    <g>
      <text x={x} y={y - 54} fontSize={30} fill={colors.ink}>
        {label}
      </text>
      {Array.from({ length: total }, (_, i) => ({ id: `turn-${i + 1}`, i })).map(({ id, i }) => {
        const shown = Math.min(1, Math.max(0, count - i));
        const over = limit >= 0 && i >= limit ? limitAmount : 0;
        return (
          <Appear
            key={id}
            x={x + i * (pill + gap) + pill / 2}
            y={y}
            amount={shown}
            opacity={1 - over * 0.65}
          >
            <rect
              x={-pill / 2}
              y={-pill / 2}
              width={pill}
              height={pill}
              rx={12}
              fill={colors.turns}
            />
            <text y={10} textAnchor="middle" fontSize={30} fontWeight={600} fill="white">
              {i + 1}
            </text>
          </Appear>
        );
      })}
      {limit >= 0 ? (
        <g opacity={limitAmount}>
          <rect
            x={lineX - 3}
            y={y - pill / 2 - 18}
            width={6}
            height={pill + 36}
            rx={3}
            fill={colors.error}
          />
        </g>
      ) : null}
      {note ? (
        <Appear x={lineX} y={y + pill / 2 + 52} amount={noteAmount}>
          <text textAnchor="middle" fontSize={28} fontWeight={600} fill={colors.error}>
            {note}
          </text>
        </Appear>
      ) : null}
      <rect
        x={x - 10}
        y={y - pill / 2 - 10}
        width={width + 20}
        height={pill + 20}
        rx={16}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </g>
  );
}

export type Seg = { from: number; to: number; color: string; amount?: number; opacity?: number };

/** 費用の横棒。目盛りは 0〜1 (全体の幅)。segs を左から塗る。limit に赤い線。 */
export function SpendBar({
  x,
  y,
  width = 692,
  height = 56,
  segs,
  limit = -1,
  limitAmount = 0,
  label = "費用",
  limitLabel = "",
  frame = 0,
}: {
  x: number;
  y: number;
  width?: number;
  height?: number;
  segs: Seg[];
  limit?: number;
  limitAmount?: number;
  label?: string;
  limitLabel?: string;
  frame?: number;
}) {
  const lineX = x + limit * width;
  return (
    <g>
      <text x={x} y={y - 22} fontSize={30} fill={colors.ink}>
        {label}
      </text>
      <rect x={x} y={y} width={width} height={height} rx={14} fill={colors.gray} opacity={0.6} />
      {segs.map((s) => (
        <rect
          key={`${s.from}-${s.color}`}
          x={x + s.from * width}
          y={y}
          width={Math.max(0, (s.to - s.from) * (s.amount ?? 1)) * width}
          height={height}
          rx={s.from === 0 ? 14 : 0}
          fill={s.color}
          opacity={s.opacity ?? 1}
        />
      ))}
      {limit >= 0 ? (
        <g opacity={limitAmount}>
          <rect
            x={lineX - 3}
            y={y - 16}
            width={6}
            height={height + 32}
            rx={3}
            fill={colors.error}
          />
          {limitLabel ? (
            <text
              x={lineX}
              y={y + height + 56}
              textAnchor="middle"
              fontSize={28}
              fontWeight={600}
              fill={colors.error}
            >
              {limitLabel}
            </text>
          ) : null}
        </g>
      ) : null}
      <rect
        x={x - 10}
        y={y - 10}
        width={width + 20}
        height={height + 20}
        rx={18}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </g>
  );
}
