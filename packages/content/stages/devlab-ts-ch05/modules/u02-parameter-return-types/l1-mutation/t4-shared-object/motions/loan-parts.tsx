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

type Point = { x: number; y: number };

const names = {
  record: { x: 1170, width: 250, color: blue, label: "呼び出し元" },
  loan: { x: 1770, width: 190, color: violet, label: "関数の中" },
};
// 右半分 (x 1040〜1880) に収める。左の半分はコードの枠。
const labelY = 262;
const cardY = 290;
const cardHeight = 92;

/** 貸出記録のカード (オブジェクト)。欄が 1 行。 */
export const cardWidth = 460;
export const cardHeightObj = 140;
export const firstCard = { x: 1260, y: 450 };
export const secondCard = { x: 1260, y: 690 };
const rowHeight = 84;

/** 矢印の先 (カードの上の縁、または 2 枚目のカードの右の縁)。 */
export const recordTarget = { x: 1340, y: firstCard.y - 8 };
export const loanTarget = { x: 1650, y: firstCard.y - 8 };
export const loanTarget2 = { x: secondCard.x + cardWidth + 2, y: secondCard.y + cardHeightObj / 2 };

/** 左半分のコードの枠。1 行目 (57 字) が 26px で収まる幅。 */
export const codePane = { x: 24, y: 340, width: 976, fontSize: 26 };

export const displayBox = { x: 1040, y: 690, width: 180, height: 140 };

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

export function NameCard({
  name,
  show,
  opacity = 1,
}: {
  name: keyof typeof names;
  show: number;
  opacity?: number;
}) {
  const { x, color, label, width } = names[name];
  const centerY = cardY + cardHeight / 2;
  return (
    <g opacity={show * opacity} transform={appear(x, centerY, show)}>
      <text x={x} y={labelY} textAnchor="middle" fontSize={32}>
        {label}
      </text>
      <rect x={x - width / 2} y={cardY} width={width} height={cardHeight} rx={22} fill={color} />
      <text
        x={x}
        y={centerY}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={mono}
        style={monoStyle}
        fontSize={48}
        fill={white}
      >
        {name}
      </text>
    </g>
  );
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpPoint = (a: Point, b: Point, t: number): Point => ({
  x: lerp(a.x, b.x, t),
  y: lerp(a.y, b.y, t),
});

/** 名前の札からカードへの矢印。`move` が 0 → 1 で、先を 1 枚目のカードの上から 2 枚目の右の縁へ移す (loan だけ)。 */
export function Pointer({
  name,
  draw,
  opacity = 1,
  highlight = 0,
  move = 0,
}: {
  name: keyof typeof names;
  draw: number;
  opacity?: number;
  highlight?: number;
  move?: number;
}) {
  const { x, color } = names[name];
  const fromY = cardY + cardHeight;
  const from = { x, y: fromY };
  const target = name === "record" ? recordTarget : loanTarget;
  const c1a = { x, y: fromY + 80 };
  const c2a = { x: target.x, y: target.y - 70 };
  const c1b = { x: 1840, y: 560 };
  const c2b = { x: loanTarget2.x + 90, y: loanTarget2.y };
  const to = lerpPoint(target, loanTarget2, move);
  const c1 = lerpPoint(c1a, c1b, move);
  const c2 = lerpPoint(c2a, c2b, move);
  const path = `M ${from.x} ${from.y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${to.x} ${to.y}`;
  const dx = to.x - c2.x;
  const dy = to.y - c2.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const tip = `M ${to.x - ux * 19 - uy * 15} ${to.y - uy * 19 + ux * 15} L ${to.x} ${to.y} L ${to.x - ux * 19 + uy * 15} ${to.y - uy * 19 - ux * 15}`;
  return (
    <g opacity={opacity * draw} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={path} stroke={pink} strokeWidth={18} opacity={highlight} />
      <path
        d={path}
        pathLength={1}
        strokeDasharray="1 1"
        strokeDashoffset={1 - draw}
        stroke={color}
        strokeWidth={8}
      />
      <g opacity={interpolate(draw, [0.85, 1], [0, 1], clamp)}>
        <path d={tip} stroke={pink} strokeWidth={18} opacity={highlight} />
        <path d={tip} stroke={color} strokeWidth={8} />
      </g>
    </g>
  );
}

/**
 * 貸出記録のカード。欄の名前 renewalsLeft と値を 1 行に並べる。
 * `fieldFrame` が欄をピンクの枠で囲む。値は `value` と `nextValue` を `swap` (0 → 1) で入れ替える。
 * `minus` が欄の横に「− 1」を出す。
 */
export function LoanCard({
  position: { x, y },
  value,
  nextValue,
  swap = 0,
  show,
  opacity = 1,
  highlight = 0,
  fieldFrame = 0,
  minus = 0,
}: {
  position: Point;
  value: number;
  nextValue?: number;
  swap?: number;
  show: number;
  opacity?: number;
  highlight?: number;
  fieldFrame?: number;
  minus?: number;
}) {
  const centerX = x + cardWidth / 2;
  const centerY = y + cardHeightObj / 2;
  const valueX = x + cardWidth - 40;
  return (
    <g opacity={show * opacity} transform={appear(centerX, centerY, show)}>
      <rect
        x={x}
        y={y}
        width={cardWidth}
        height={cardHeightObj}
        rx={22}
        fill={white}
        stroke={grey}
        strokeWidth={6}
      />
      <rect
        x={x - 8}
        y={y - 8}
        width={cardWidth + 16}
        height={cardHeightObj + 16}
        rx={30}
        fill="none"
        stroke={pink}
        strokeWidth={6}
        opacity={highlight}
      />
      <rect
        x={x + 16}
        y={centerY - rowHeight / 2}
        width={cardWidth - 32}
        height={rowHeight}
        rx={14}
        fill="none"
        stroke={pink}
        strokeWidth={6}
        opacity={fieldFrame}
      />
      <g fontFamily={mono} style={monoStyle} dominantBaseline="central">
        <text x={x + 36} y={centerY} fontSize={34}>
          renewalsLeft
        </text>
        <text x={valueX} y={centerY} fontSize={64} textAnchor="end" opacity={1 - swap}>
          {value}
        </text>
        {nextValue === undefined ? null : (
          <text x={valueX} y={centerY} fontSize={64} textAnchor="end" opacity={swap}>
            {nextValue}
          </text>
        )}
        <text
          x={x + cardWidth + 24}
          y={centerY}
          fontSize={48}
          fill={pink}
          opacity={minus}
          fontWeight={700}
        >
          − 1
        </text>
      </g>
    </g>
  );
}

/** 「表示」の欄。`show` が 0 → 1 で値が出る。 */
export function DisplayBox({ value, show }: { value: number; show: number }) {
  const { x, y, width, height } = displayBox;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={18}
        fill={white}
        stroke={grey}
        strokeWidth={6}
      />
      <text x={x + 24} y={y + 36} fontSize={28} fill={ink}>
        表示
      </text>
      <text
        x={x + width / 2}
        y={y + 94}
        fontSize={64}
        fontFamily={mono}
        style={monoStyle}
        textAnchor="middle"
        dominantBaseline="central"
        opacity={show}
      >
        {value}
      </text>
    </g>
  );
}
