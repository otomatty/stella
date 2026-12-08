import type { ReactNode } from "react";
import { Img } from "remotion";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import robot from "../../assets/art/robot.png";
import { Appear } from "./shared";

// 名前と色の対応は動画 1 本で 2 色。別名 (opus) = 紫、完全なモデル ID = 青。強調はピンクの枠だけ。
export const colors = {
  alias: "#8330C7",
  id: "#2563EB",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  soft: "#F4F4F6",
  ink: "#0E0E10",
  muted: "#5C5C66",
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';
export { GREEN, RED };

const advance = (char: string) => (/^[\x20-\x7e]$/u.test(char) ? 0.6 : 1);
export const widthOf = (text: string, font: number) =>
  Array.from(text).reduce((sum, char) => sum + advance(char), 0) * font;

export function Ring({
  x,
  y,
  width,
  height,
  amount,
  radius = 16,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  amount: number;
  radius?: number;
}) {
  return (
    <rect
      x={x - 6}
      y={y - 6}
      width={width + 12}
      height={height + 12}
      rx={radius}
      fill="none"
      stroke={colors.accent}
      strokeWidth={5}
      opacity={amount}
    />
  );
}

/** 等幅の札。x は左端、y は中心。 */
export function Tag({
  x,
  y,
  text,
  fill,
  font = 28,
  amount = 1,
  opacity = 1,
  focus = 0,
}: {
  x: number;
  y: number;
  text: string;
  fill: string;
  font?: number;
  amount?: number;
  opacity?: number;
  focus?: number;
}) {
  const w = widthOf(text, font) + 44;
  const h = font + 26;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect y={-h / 2} width={w} height={h} rx={14} fill={fill} />
      <text
        x={22}
        y={font * 0.36}
        fontFamily={MONO}
        fontSize={font}
        fontWeight={600}
        fill="white"
        xmlSpace="preserve"
      >
        {text}
      </text>
      <Ring x={0} y={-h / 2} width={w} height={h} radius={18} amount={focus} />
    </Appear>
  );
}

export function Robot({
  x,
  y,
  size = 260,
  hue = 0,
  amount = 1,
}: {
  x: number;
  y: number;
  size?: number;
  hue?: number;
  amount?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <foreignObject x={-size / 2} y={-size / 2} width={size} height={size}>
        <Img
          src={robot}
          alt=""
          style={{
            display: "block",
            width: size,
            height: size,
            filter: `hue-rotate(${hue}deg)`,
            mixBlendMode: "multiply",
          }}
        />
      </foreignObject>
    </Appear>
  );
}

export function Arrow({
  x1,
  y1,
  x2,
  y2,
  amount = 1,
  color = colors.muted,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  amount?: number;
  color?: string;
}) {
  const tx = x1 + (x2 - x1) * amount;
  const ty = y1 + (y2 - y1) * amount;
  const a = Math.atan2(y2 - y1, x2 - x1);
  const head = (d: number) => `${tx - 18 * Math.cos(a - d)} ${ty - 18 * Math.sin(a - d)}`;
  return (
    <g opacity={Math.min(1, amount * 3)}>
      <path
        d={`M ${x1} ${y1} L ${tx} ${ty}`}
        stroke={color}
        strokeWidth={5}
        strokeLinecap="round"
      />
      <path
        d={`M ${head(0.5)} L ${tx} ${ty} L ${head(-0.5)}`}
        fill="none"
        stroke={color}
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={amount > 0.8 ? 1 : 0}
      />
    </g>
  );
}

/** 疑問の印。原点は円の中心。 */
export function Question({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <circle r={36} fill="white" stroke={colors.accent} strokeWidth={5} />
      <text y={14} textAnchor="middle" fontSize={44} fontWeight={700} fill={colors.accent}>
        ?
      </text>
    </Appear>
  );
}

/** 角丸の札。x, y は左上。 */
export function Card({
  x,
  y,
  w,
  h,
  amount = 1,
  opacity = 1,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  amount?: number;
  opacity?: number;
  children?: ReactNode;
}) {
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect width={w} height={h} rx={18} fill={colors.soft} stroke={colors.gray} strokeWidth={3} />
      {children}
    </Appear>
  );
}

/** 左の状況の札 3 枚 (クイズと答えで共通)。x=100..1100。 */
export function FactCards({ amounts = [1, 1, 1] }: { amounts?: readonly number[] }) {
  const rows = [
    { y: 230, label: "先月の評価で使った ID", tag: "claude-opus-5-5", fill: colors.id },
    { y: 420, label: "今月の変更", tag: "プロンプトだけ", fill: colors.ink, plain: true },
    { y: 610, label: "環境変数 ANTHROPIC_MODEL", tag: "別の ID", fill: colors.muted, plain: true },
  ];
  return (
    <g>
      {rows.map((r, i) => (
        <g key={r.label}>
          <Card x={100} y={r.y} w={1000} h={150} amount={amounts[i]}>
            <text x={34} y={62} fontSize={32} fontWeight={600} fill={colors.ink}>
              {r.label}
            </text>
          </Card>
          {r.plain ? (
            <Appear x={134} y={r.y + 108} amount={amounts[i]}>
              <rect y={-26} width={widthOf(r.tag, 30) + 40} height={52} rx={26} fill={r.fill} />
              <text x={20} y={10} fontSize={30} fontWeight={600} fill="white">
                {r.tag}
              </text>
            </Appear>
          ) : (
            <Tag x={134} y={r.y + 108} text={r.tag} fill={r.fill} amount={amounts[i]} />
          )}
        </g>
      ))}
    </g>
  );
}
