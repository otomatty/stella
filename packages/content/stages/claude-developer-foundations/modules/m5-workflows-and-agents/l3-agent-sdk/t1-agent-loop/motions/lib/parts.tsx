import type { ReactNode } from "react";
import { Img } from "remotion";
import robot from "../../assets/art/robot.png";
import { Appear } from "./shared";

// 同じ名前は同じ色: アプリ = 青、Claude = 紫、SDK = 橙、強調 = ピンク。
export const colors = {
  app: "#2563EB",
  claude: "#8330C7",
  sdk: "#D97706",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  ink: "#0E0E10",
  muted: "#5C5C66",
  faint: "#BDBDC6",
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

export const monoWidth = (text: string, font: number) =>
  Array.from(text).reduce((s, c) => s + (/[\x20-\x7e]/u.test(c) ? 0.6 : 1), 0) * font;

export function Robot({ x, y, size = 460 }: { x: number; y: number; size?: number }) {
  return (
    <foreignObject x={x - size / 2} y={y - size / 2} width={size} height={size}>
      <Img src={robot} alt="" style={{ display: "block", width: size, height: size }} />
    </foreignObject>
  );
}

/** 札 (角丸の枠)。原点は中心。 */
export function Chip({
  x,
  y,
  text,
  color,
  solid = false,
  font = 28,
  width,
  amount = 1,
  opacity = 1,
  mono = false,
}: {
  x: number;
  y: number;
  text: string;
  color: string;
  solid?: boolean;
  font?: number;
  width?: number;
  amount?: number;
  opacity?: number;
  mono?: boolean;
}) {
  const w = width ?? monoWidth(text, font) + 44;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-w / 2}
        y={-font * 0.95}
        width={w}
        height={font * 1.9}
        rx={14}
        fill={solid ? color : "white"}
        stroke={color}
        strokeWidth={4}
      />
      <text
        y={font * 0.35}
        textAnchor="middle"
        fontFamily={mono ? MONO : undefined}
        fontSize={font}
        fontWeight={600}
        fill={solid ? "white" : colors.ink}
      >
        {text}
      </text>
    </Appear>
  );
}

export function QuestionMark({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <text textAnchor="middle" fontSize={190} fontWeight={700} fill={colors.accent}>
        ?
      </text>
    </Appear>
  );
}

/** 線の矢印。from → to (直線)。 */
export function Line({
  from,
  to,
  color,
  draw = 1,
  width = 6,
}: {
  from: { x: number; y: number };
  to: { x: number; y: number };
  color: string;
  draw?: number;
  width?: number;
}) {
  const tx = from.x + (to.x - from.x) * draw;
  const ty = from.y + (to.y - from.y) * draw;
  const a = Math.atan2(to.y - from.y, to.x - from.x);
  const head = (d: number) => `${tx - 18 * Math.cos(a - d)} ${ty - 18 * Math.sin(a - d)}`;
  return (
    <g
      opacity={Math.min(1, draw * 3)}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={`M ${from.x} ${from.y} L ${tx} ${ty}`} />
      <path d={`M ${head(0.5)} L ${tx} ${ty} L ${head(-0.5)}`} opacity={draw > 0.85 ? 1 : 0} />
    </g>
  );
}

export function Cross({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <path
        d="M -18 -18 L 18 18 M 18 -18 L -18 18"
        fill="none"
        stroke="#E5342B"
        strokeWidth={7}
        strokeLinecap="round"
      />
    </Appear>
  );
}

export function Frame({ children }: { children: ReactNode }) {
  return <g>{children}</g>;
}
