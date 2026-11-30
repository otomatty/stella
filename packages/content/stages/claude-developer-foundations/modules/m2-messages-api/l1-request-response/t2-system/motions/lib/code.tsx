import type { ReactNode } from "react";
import { colors } from "./objects";

// 共通の窓は x=100..1200、y=270..870。7行でも最終ベースラインは814。
export const CODE = { x: 144, y: 370, font: 28, line: 74 };
export const codeColors = { user: "#8DB4FF", assistant: "#C9A7F5" };
export const rowY = (row: number) => CODE.y + row * CODE.line;
// JetBrains Mono の半角は0.6em、日本語の Noto Sans JP は1em。
export const widthOf = (text: string) =>
  Array.from(text).reduce((width, c) => width + (/[\x20-\x7e]/u.test(c) ? 0.6 : 1), 0) * CODE.font;
export function CodeWindow({ children, title }: { children: ReactNode; title?: string }) {
  return (
    <g>
      {title ? (
        <text x={100} y={235} fontSize={28} fontWeight={600} fill={colors.assistant}>
          {title}
        </text>
      ) : null}
      <rect x={100} y={270} width={1100} height={600} rx={22} fill={colors.assistant} />
      <rect x={112} y={310} width={1076} height={548} rx={12} fill={colors.ink} />
      <circle cx={128} cy={290} r={5} fill="white" />
      <circle cx={148} cy={290} r={5} fill="white" />
      <circle cx={168} cy={290} r={5} fill="white" />
      {children}
    </g>
  );
}

export function CodeText({
  y,
  children,
  opacity = 1,
  color = "white",
}: {
  y: number;
  children: string;
  opacity?: number;
  color?: string;
}) {
  return (
    <text
      x={CODE.x}
      y={y}
      fontFamily='"JetBrains Mono", "Noto Sans JP", monospace'
      fontSize={CODE.font}
      fill={color}
      opacity={opacity}
      xmlSpace="preserve"
    >
      {children}
    </text>
  );
}
