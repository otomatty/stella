import { colors, MONO } from "./parts";
import { Appear } from "./shared";

/** 中央を原点にした札。title は 1 行目、sub は小さい 2 行目。frame でピンクの枠を重ねる。 */
export function Card({
  x,
  y,
  w,
  h,
  title,
  sub,
  color = colors.ink,
  solid = false,
  mono = false,
  amount = 1,
  opacity = 1,
  frame = 0,
  dashed = false,
  size = 30,
  subSize = 24,
  subColor,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  color?: string;
  solid?: boolean;
  mono?: boolean;
  amount?: number;
  opacity?: number;
  frame?: number;
  dashed?: boolean;
  size?: number;
  subSize?: number;
  subColor?: string;
}) {
  const fg = solid ? "white" : colors.ink;
  const titleY = sub ? -h * 0.1 + size * 0.2 : size * 0.35;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={18}
        fill={solid ? color : "white"}
        stroke={color}
        strokeWidth={5}
        strokeDasharray={dashed ? "10 8" : undefined}
      />
      <text
        y={titleY}
        textAnchor="middle"
        fontFamily={mono ? MONO : undefined}
        fontSize={size}
        fontWeight={600}
        fill={fg}
      >
        {title}
      </text>
      {sub ? (
        <text
          y={h * 0.26 + subSize * 0.2}
          textAnchor="middle"
          fontSize={subSize}
          fill={solid ? "white" : (subColor ?? colors.ink)}
        >
          {sub}
        </text>
      ) : null}
      <rect
        x={-w / 2 - 10}
        y={-h / 2 - 10}
        width={w + 20}
        height={h + 20}
        rx={24}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </Appear>
  );
}

/** 小さな見出し (中央揃え)。 */
export function Label({
  x,
  y,
  text,
  color = colors.ink,
  size = 28,
  amount = 1,
  opacity = 1,
  mono = false,
  weight = 600,
}: {
  x: number;
  y: number;
  text: string;
  color?: string;
  size?: number;
  amount?: number;
  opacity?: number;
  mono?: boolean;
  weight?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <text
        textAnchor="middle"
        fontFamily={mono ? MONO : undefined}
        fontSize={size}
        fontWeight={weight}
        fill={color}
      >
        {text}
      </text>
    </Appear>
  );
}
