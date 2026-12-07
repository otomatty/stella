import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
const grey = "#DDDDE2";
const ink = "#0E0E10";
const white = "#FFFFFF";
const mono = "JetBrains Mono";
const monoStyle = { fontVariantLigatures: "none" } as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const codeLinesFirst = [
  "class ReturnBasket {",
  "  shelfCodes: string[] = [];",
  "  takeNext(): string | undefined {",
  "    return this.shelfCodes.shift();",
  "  }",
  "}",
  "const basket = new ReturnBasket();",
  'basket.shelfCodes.push("B2");',
  "basket.takeNext();",
];
export const codeLinesSecond = [...codeLinesFirst, "basket.takeNext();"];
export const codePane = { x: 24, y: 257, width: 976, fontSize: 26 };

// 配列の枠 (x 1310〜1870)。要素のマスは x 1360。戻り値のマスの枠は x 1310〜1600。
export const arrayBox = { x: 1310, y: 300, width: 560, height: 130 };
export const returnBox = { x: 1310, y: 560, width: 290, height: 140 };
export const cellSize = { width: 170, height: 90 };
export const cellInArray = { x: 1360, y: 320 };
export const cellOut = { x: 1360, y: 180 };
export const cellInReturn = { x: 1360, y: 585 };

export function useSeconds() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
}

export function useBeatProgress(beats: MotionProps["beats"]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elapsed = beatElapsed(beats, frame, fps);
  return (index: number, duration = 0.45, delay = 0) => {
    const beat = beats[index];
    const pace = beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 1.2) : 1;
    return interpolate(elapsed(index), [delay * pace, (delay + duration) * pace], [0, 1], clamp);
  };
}

export function appear(x: number, y: number, progress: number) {
  return `translate(${x} ${y}) scale(${0.94 + 0.06 * progress}) translate(${-x} ${-y})`;
}

export function Diagram({ children }: { children: ReactNode }) {
  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {children}
    </svg>
  );
}

/** 札 (付箋)。青 = shelfCodes、紫 = 戻り値。 */
export function NameTag({
  x,
  y,
  width,
  color,
  label,
  isMono,
  show,
}: {
  x: number;
  y: number;
  width: number;
  color: string;
  label: string;
  isMono: boolean;
  show: number;
}) {
  const cx = x + width / 2;
  const cy = y + 35;
  return (
    <g opacity={show} transform={appear(cx, cy, show)}>
      <rect x={x} y={y} width={width} height={70} rx={18} fill={color} />
      <text
        x={cx}
        y={cy}
        textAnchor="middle"
        dominantBaseline="central"
        fill={white}
        fontFamily={isMono ? mono : "Noto Sans JP"}
        style={monoStyle}
        fontSize={isMono ? 34 : 36}
        fontWeight={isMono ? 400 : 700}
      >
        {label}
      </text>
    </g>
  );
}

/** 角かっこ付きの横長の枠 (配列)。focus はピンクの枠の濃さ。 */
export function ArrayFrame({ show, focus }: { show: number; focus: number }) {
  const { x, y, width, height } = arrayBox;
  return (
    <g opacity={show} transform={appear(x + width / 2, y + height / 2, show)}>
      <rect
        x={x - 12}
        y={y - 12}
        width={width + 24}
        height={height + 24}
        rx={30}
        fill="none"
        stroke={pink}
        strokeWidth={6}
        opacity={focus}
      />
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={22}
        fill={white}
        stroke={grey}
        strokeWidth={6}
      />
      <path
        d={`M ${x + 38} ${y + 18} H ${x + 20} V ${y + height - 18} H ${x + 38}`}
        fill="none"
        stroke={ink}
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={`M ${x + width - 38} ${y + 18} H ${x + width - 20} V ${y + height - 18} H ${x + width - 38}`}
        fill="none"
        stroke={ink}
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** 戻り値のマス。紫の細い縁。 */
export function ReturnFrame({ show }: { show: number }) {
  const { x, y, width, height } = returnBox;
  return (
    <g opacity={show} transform={appear(x + width / 2, y + height / 2, show)}>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={22}
        fill={white}
        stroke={violet}
        strokeWidth={5}
      />
    </g>
  );
}

/** 要素のマス ("B2")。 */
export function Cell({
  x,
  y,
  opacity,
  label,
}: {
  x: number;
  y: number;
  opacity: number;
  label: string;
}) {
  return (
    <g
      opacity={opacity}
      transform={appear(x + cellSize.width / 2, y + cellSize.height / 2, opacity)}
    >
      <rect
        x={x}
        y={y}
        width={cellSize.width}
        height={cellSize.height}
        rx={14}
        fill="#F4F4F6"
        stroke={grey}
        strokeWidth={3}
      />
      <text
        x={x + cellSize.width / 2}
        y={y + cellSize.height / 2}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={mono}
        style={monoStyle}
        fontSize={56}
        fontWeight={700}
      >
        {label}
      </text>
    </g>
  );
}

export function UndefinedText({ show }: { show: number }) {
  const { x, y, width, height } = returnBox;
  return (
    <text
      x={x + width / 2}
      y={y + height / 2}
      opacity={show}
      textAnchor="middle"
      dominantBaseline="central"
      fontFamily={mono}
      style={monoStyle}
      fontSize={38}
      fontWeight={700}
      transform={appear(x + width / 2, y + height / 2, show)}
    >
      undefined
    </text>
  );
}
