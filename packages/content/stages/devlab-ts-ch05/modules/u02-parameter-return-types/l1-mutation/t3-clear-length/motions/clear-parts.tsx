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
  queue: { x: 1190, width: 260, color: blue, label: "呼び出し元" },
  seatQueue: { x: 1690, width: 340, color: violet, label: "関数の中" },
};
const labelY = 220;
const cardY = 250;
const cardHeight = 92;
// 配列の箱 (x 1250〜1610)。要素のマス 2 つ。length の欄は箱の下。
export const box = { x: 1250, y: 470, width: 360, height: 130 };
export const lengthField = { x: 1330, y: 640, width: 200, height: 100 };
export const queueTarget = { x: 1330, y: box.y - 10 };
export const seatQueueTarget = { x: 1530, y: box.y - 10 };
export const displayBox = { x: 1080, y: 780, width: 760, height: 160 };

export const codeLines = [
  "function closeQueue(seatQueue: number[]): void {",
  "  seatQueue.length = 0;",
  "}",
  "const queue = [7, 15];",
  "closeQueue(queue);",
];
export const codeLinesFull = [...codeLines, "console.log(queue);", "console.log(queue.length);"];
export const codePane = { x: 24, y: 300, width: 976, fontSize: 30 };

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

function appear(x: number, y: number, progress: number) {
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

export function NameCard({ name, show }: { name: keyof typeof names; show: number }) {
  const { x, color, label, width } = names[name];
  const centerY = cardY + cardHeight / 2;
  return (
    <g opacity={show} transform={appear(x, centerY, show)}>
      <text x={x} y={labelY} textAnchor="middle" fontSize={36}>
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

export function Pointer({
  name,
  target,
  draw,
  highlight = 0,
}: {
  name: keyof typeof names;
  target: { x: number; y: number };
  draw: number;
  highlight?: number;
}) {
  const { x, color } = names[name];
  const fromY = cardY + cardHeight;
  const bendY = (fromY + target.y) / 2;
  const path = `M ${x} ${fromY} C ${x} ${bendY}, ${target.x} ${bendY}, ${target.x} ${target.y}`;
  const tip = `M ${target.x - 15} ${target.y - 19} L ${target.x} ${target.y} L ${target.x + 15} ${target.y - 19}`;
  return (
    <g opacity={draw} fill="none" strokeLinecap="round" strokeLinejoin="round">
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
 * 配列の箱。要素のマス (7、15) と、下の length の欄を描く。
 * cells: マスが残っている割合 (1 → 0 で消える)。valueMix: length の値 2 から 0 への切り替え。
 * lengthShow: length の欄の不透明度 (既定は 1)。
 */
export function ArrayBox({
  cells,
  valueMix,
  cellFocus = 0,
  lengthFocus = 0,
  lengthFrame = 0,
  lengthShow = 1,
}: {
  cells: number;
  valueMix: number;
  cellFocus?: number;
  lengthFocus?: number;
  lengthFrame?: number;
  lengthShow?: number;
}) {
  const cellY = box.y + 20;
  const cellW = 150;
  const cellXs = [box.x + 20, box.x + 190];
  const empty = 1 - cells;
  return (
    <g>
      <rect
        x={box.x}
        y={box.y}
        width={box.width}
        height={box.height}
        rx={22}
        fill={white}
        stroke={grey}
        strokeWidth={6}
      />
      <g
        fontFamily={mono}
        style={monoStyle}
        fontSize={64}
        dominantBaseline="central"
        textAnchor="middle"
      >
        {[7, 15].map((value, index) => (
          <g key={value} opacity={cells} transform={`translate(0 ${-20 * empty})`}>
            <rect
              x={cellXs[index] - 8}
              y={cellY - 8}
              width={cellW + 16}
              height={90 + 16}
              rx={20}
              fill="none"
              stroke={pink}
              strokeWidth={6}
              opacity={cellFocus}
            />
            <rect
              x={cellXs[index]}
              y={cellY}
              width={cellW}
              height={90}
              rx={14}
              fill="#F4F4F6"
              stroke={grey}
              strokeWidth={3}
            />
            <text x={cellXs[index] + cellW / 2} y={cellY + 45}>
              {value}
            </text>
          </g>
        ))}
        <text x={box.x + box.width / 2} y={box.y + box.height / 2} opacity={empty}>
          []
        </text>
      </g>
      <g opacity={lengthShow}>
        <text
          x={lengthField.x - 20}
          y={lengthField.y + lengthField.height / 2}
          textAnchor="end"
          dominantBaseline="central"
          fontFamily={mono}
          style={monoStyle}
          fontSize={32}
        >
          length
        </text>
        <rect
          x={lengthField.x - 8}
          y={lengthField.y - 8}
          width={lengthField.width + 16}
          height={lengthField.height + 16}
          rx={22}
          fill="none"
          stroke={pink}
          strokeWidth={6}
          opacity={Math.max(lengthFocus, lengthFrame)}
        />
        <rect
          x={lengthField.x}
          y={lengthField.y}
          width={lengthField.width}
          height={lengthField.height}
          rx={16}
          fill={white}
          stroke={grey}
          strokeWidth={4}
        />
        <g
          fontFamily={mono}
          style={monoStyle}
          fontSize={64}
          textAnchor="middle"
          dominantBaseline="central"
        >
          <text
            x={lengthField.x + lengthField.width / 2}
            y={lengthField.y + lengthField.height / 2}
            opacity={1 - valueMix}
          >
            2
          </text>
          <text
            x={lengthField.x + lengthField.width / 2}
            y={lengthField.y + lengthField.height / 2}
            opacity={valueMix}
          >
            0
          </text>
        </g>
      </g>
    </g>
  );
}

/** 「表示」の欄。[] と 0 を順に足す (8-2-3 の表示と同じ見た目)。 */
export function DisplayBox({ first, second }: { first: number; second: number }) {
  const { x, y, width, height } = displayBox;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={22}
        fill={white}
        stroke={grey}
        strokeWidth={4}
      />
      <text
        x={x + 90}
        y={y + height / 2}
        fontSize={32}
        textAnchor="middle"
        dominantBaseline="central"
      >
        表示
      </text>
      <g
        fontFamily={mono}
        style={monoStyle}
        fontSize={56}
        dominantBaseline="central"
        textAnchor="middle"
      >
        <g opacity={first}>
          <rect
            x={x + 200}
            y={y + 30}
            width={230}
            height={100}
            rx={20}
            fill="#F4F4F6"
            stroke={grey}
            strokeWidth={3}
          />
          <text x={x + 315} y={y + height / 2}>
            []
          </text>
        </g>
        <g opacity={second}>
          <rect
            x={x + 470}
            y={y + 30}
            width={230}
            height={100}
            rx={20}
            fill="#F4F4F6"
            stroke={grey}
            strokeWidth={3}
          />
          <text x={x + 585} y={y + height / 2}>
            0
          </text>
        </g>
      </g>
    </g>
  );
}
