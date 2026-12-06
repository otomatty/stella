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

const names = {
  seats: { x: 1190, width: 260, color: blue, label: "呼び出し元" },
  takenSeats: { x: 1690, width: 340, color: violet, label: "関数の中" },
};
// 右半分 (x 1020〜1896) に収める。左の半分はコードの枠。
const labelY = 262;
const cardY = 290;
const cardHeight = 92;
const boxWidth = 300;
const boxHeight = 130;
const boxY = 560;
export const sharedArray = { x: 1230, y: boxY };
export const newArray = { x: 1580, y: 640 };
export const seatsTarget = { x: 1310, y: boxY - 10 };
export const takenSeatsTarget = { x: 1450, y: boxY - 10 };
export const newArrayTarget = { x: 1730, y: newArray.y - 10 };

export const codeLines = [
  "function markSeatUsed(takenSeats: number[]): void {",
  "  takenSeats = [12];",
  "}",
  "const seats = [5];",
  "markSeatUsed(seats);",
];
/** 左半分のコードの枠。いちばん長い行 (51 字) が 30px で収まる幅。縦は画面の中央 (480) にそろえる。 */
export const codePane = { x: 24, y: 340, width: 976, fontSize: 30 };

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
  const { x, color, label, width: cardWidth } = names[name];
  const centerY = cardY + cardHeight / 2;
  return (
    <g opacity={show * opacity} transform={appear(x, centerY, show)}>
      <text x={x} y={labelY} textAnchor="middle" fontSize={36}>
        {label}
      </text>
      <rect
        x={x - cardWidth / 2}
        y={cardY}
        width={cardWidth}
        height={cardHeight}
        rx={22}
        fill={color}
      />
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

export function Pointer({
  name,
  target,
  draw,
  opacity = 1,
  highlight = 0,
}: {
  name: keyof typeof names;
  target: { x: number; y: number };
  draw: number;
  opacity?: number;
  highlight?: number;
}) {
  const { x, color } = names[name];
  const fromY = cardY + cardHeight;
  const bendY = (fromY + target.y) / 2;
  const path = `M ${x} ${fromY} C ${x} ${bendY}, ${target.x} ${bendY}, ${target.x} ${target.y}`;
  const tip = `M ${target.x - 15} ${target.y - 19} L ${target.x} ${target.y} L ${target.x + 15} ${target.y - 19}`;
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

export function ArrayBox({
  position: { x, y },
  value,
  show,
  opacity = 1,
  highlight = 0,
  expand = 0,
  insert = 0,
}: {
  position: { x: number; y: number };
  value: "[5]" | "[12]";
  show: number;
  opacity?: number;
  highlight?: number;
  expand?: number;
  insert?: number;
}) {
  const centerX = x + boxWidth / 2;
  const centerY = y + boxHeight / 2;
  const width = boxWidth + 154 * expand;
  const afterFive = centerX + 19.2;
  const bracketX = afterFive + 153.6 * expand;

  return (
    <g opacity={show * opacity} transform={appear(centerX, centerY, show)}>
      <rect
        x={x}
        y={y}
        width={width}
        height={boxHeight}
        rx={22}
        fill={white}
        stroke={grey}
        strokeWidth={6}
      />
      <rect
        x={x - 8}
        y={y - 8}
        width={width + 16}
        height={boxHeight + 16}
        rx={30}
        fill="none"
        stroke={pink}
        strokeWidth={6}
        opacity={highlight}
      />
      <g fontFamily={mono} style={monoStyle} fontSize={64} dominantBaseline="central">
        {value === "[12]" ? (
          <text x={centerX} y={centerY} textAnchor="middle">
            [12]
          </text>
        ) : (
          <>
            <text
              x={afterFive}
              y={centerY}
              textAnchor="end"
              textLength={76.8}
              lengthAdjust="spacingAndGlyphs"
            >
              [5
            </text>
            <svg
              x={afterFive}
              y={y}
              width={Math.max(0, bracketX - afterFive)}
              height={boxHeight}
              overflow="hidden"
            >
              <text
                x={38 * (1 - insert)}
                y={boxHeight / 2}
                opacity={insert}
                textLength={153.6}
                lengthAdjust="spacingAndGlyphs"
              >
                , 12
              </text>
            </svg>
            <text x={bracketX} y={centerY}>
              ]
            </text>
          </>
        )}
      </g>
    </g>
  );
}
