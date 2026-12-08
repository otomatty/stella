import { colors, Focus, MONO } from "./parts";
import { Appear } from "./shared";

// usage の 3 つの入力の値。読み込み = 青、書き込み = 紫、区切りより後ろ = 濃い灰色。
export const FIELDS = [
  { key: "cache_read_input_tokens", color: colors.fixed },
  { key: "cache_creation_input_tokens", color: colors.varying },
  { key: "input_tokens", color: colors.muted },
] as const;
const HEAD = 70;
const ROW = 84;
export const cardHeight = HEAD + ROW * 3 + 16;
export const rowCenter = (y: number, i: number) => y + HEAD + ROW * i + ROW / 2;

/** 応答の usage の記録。x, y は左上。values が null の行は値の枠だけ (疑問の印を出す)。 */
export function UsageCard({
  x,
  y,
  w,
  values,
  card = 1,
  rows = [1, 1, 1],
  focus = [0, 0, 0],
  font = 26,
}: {
  x: number;
  y: number;
  w: number;
  values: readonly (string | null)[];
  card?: number;
  rows?: readonly number[];
  focus?: readonly number[];
  font?: number;
}) {
  return (
    <g>
      <Appear x={0} y={0} amount={card}>
        <rect
          x={x}
          y={y}
          width={w}
          height={cardHeight}
          rx={20}
          fill="white"
          stroke={colors.gray}
          strokeWidth={5}
        />
        <text
          x={x + 30}
          y={y + 46}
          fontFamily={MONO}
          fontSize={30}
          fontWeight={600}
          fill={colors.ink}
        >
          usage
        </text>
      </Appear>
      {FIELDS.map((field, i) => {
        const cy = rowCenter(y, i);
        return (
          <Appear key={field.key} x={0} y={0} amount={rows[i]}>
            <rect x={x + 24} y={cy - 28} width={w - 48} height={56} rx={12} fill={colors.soft} />
            <rect x={x + 34} y={cy - 14} width={12} height={28} rx={4} fill={field.color} />
            <text x={x + 62} y={cy + 9} fontFamily={MONO} fontSize={font} fill={colors.ink}>
              {field.key}
            </text>
            <text
              x={x + w - 40}
              y={cy + 10}
              textAnchor="end"
              fontFamily={MONO}
              fontSize={font + 4}
              fontWeight={700}
              fill={values[i] === null ? colors.accent : field.color}
            >
              {values[i] ?? "?"}
            </text>
            <Focus
              x={x + 24}
              y={cy - 28}
              width={w - 48}
              height={56}
              amount={focus[i]}
              radius={16}
            />
          </Appear>
        );
      })}
    </g>
  );
}
