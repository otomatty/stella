import type { ReactNode } from "react";
import { Img } from "remotion";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import robot from "../../assets/art/robot.png";
import { Appear } from "./shared";

// 名前と色の対応: 拒否 = 赤、確認 = 紫、許可 = 青。強調はピンクの枠だけ。
export const colors = {
  deny: RED,
  ask: "#8330C7",
  allow: "#2563EB",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  soft: "#F4F4F6",
  ink: "#0E0E10",
  green: GREEN,
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

const advance = (char: string) => (/^[\x20-\x7e]$/u.test(char) ? 0.6 : 1);
export const widthOf = (text: string, font: number) =>
  Array.from(text).reduce((sum, char) => sum + advance(char), 0) * font;

export function Focus({
  x,
  y,
  width,
  height,
  amount,
  radius = 14,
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
      x={x - 5}
      y={y - 5}
      width={width + 10}
      height={height + 10}
      rx={radius}
      fill="none"
      stroke={colors.accent}
      strokeWidth={5}
      opacity={amount}
    />
  );
}

/** 札。原点は札の中心。 */
export function Tag({
  text,
  fill = "white",
  color = colors.ink,
  stroke = colors.gray,
  font = 28,
  mono = false,
  amount = 1,
  opacity = 1,
  focus = 0,
  x = 0,
  y = 0,
  pad = 36,
}: {
  text: string;
  fill?: string;
  color?: string;
  stroke?: string;
  font?: number;
  mono?: boolean;
  amount?: number;
  opacity?: number;
  focus?: number;
  x?: number;
  y?: number;
  pad?: number;
}) {
  const width = widthOf(text, font) + pad * 2;
  const height = font + 28;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        rx={14}
        fill={fill}
        stroke={stroke}
        strokeWidth={4}
      />
      <text
        y={font * 0.36}
        textAnchor="middle"
        fontFamily={mono ? MONO : undefined}
        fontSize={font}
        fontWeight={600}
        fill={color}
      >
        {text}
      </text>
      <Focus x={-width / 2} y={-height / 2} width={width} height={height} amount={focus} />
    </Appear>
  );
}

/** 白い枠。x, y, w, h は枠の左上と大きさ (SVG の座標)。 */
export function Panel({
  x,
  y,
  w,
  h,
  title,
  amount = 1,
  opacity = 1,
  stroke = colors.gray,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title?: string;
  amount?: number;
  opacity?: number;
  stroke?: string;
  children?: ReactNode;
}) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  return (
    <Appear x={cx} y={cy} amount={amount} opacity={opacity}>
      <g transform={`translate(${-cx} ${-cy})`}>
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          rx={22}
          fill="white"
          stroke={stroke}
          strokeWidth={5}
        />
        {title ? (
          <text x={x + 28} y={y + 44} fontSize={28} fill={colors.ink}>
            {title}
          </text>
        ) : null}
        {children}
      </g>
    </Appear>
  );
}

/** 切れ目の無い × の印。原点は中心。 */
export function Cross({
  amount = 1,
  x = 0,
  y = 0,
  size = 22,
}: {
  amount?: number;
  x?: number;
  y?: number;
  size?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <path
        d={`M ${-size} ${-size} L ${size} ${size} M ${size} ${-size} L ${-size} ${size}`}
        fill="none"
        stroke={RED}
        strokeWidth={8}
        strokeLinecap="round"
      />
    </Appear>
  );
}

export function Check({
  amount = 1,
  x = 0,
  y = 0,
  size = 22,
}: {
  amount?: number;
  x?: number;
  y?: number;
  size?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <path
        d={`M ${-size} 0 L ${-size / 3} ${size * 0.8} L ${size} ${-size * 0.7}`}
        fill="none"
        stroke={GREEN}
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Appear>
  );
}

/** Claude のロボット。原点は左上。 */
export function Robot({
  x,
  y,
  size,
  amount = 1,
}: {
  x: number;
  y: number;
  size: number;
  amount?: number;
}) {
  return (
    <Appear x={x + size / 2} y={y + size / 2} amount={amount}>
      <foreignObject x={-size / 2} y={-size / 2} width={size} height={size}>
        <Img src={robot} alt="" style={{ display: "block", width: size, height: size }} />
      </foreignObject>
    </Appear>
  );
}

/** 下向きの矢印 (線と矢じりを同じ色に)。 */
export function Down({
  x,
  y1,
  y2,
  color = colors.ink,
  draw = 1,
}: {
  x: number;
  y1: number;
  y2: number;
  color?: string;
  draw?: number;
}) {
  const end = y1 + (y2 - y1) * draw;
  return (
    <g opacity={draw > 0 ? 1 : 0} stroke={color} strokeWidth={6} strokeLinecap="round" fill="none">
      <path d={`M ${x} ${y1} V ${end}`} />
      <path d={`M ${x - 14} ${end - 16} L ${x} ${end} L ${x + 14} ${end - 16}`} />
    </g>
  );
}

/** 右向きの矢印。 */
export function Right({
  y,
  x1,
  x2,
  color = colors.ink,
  draw = 1,
}: {
  y: number;
  x1: number;
  x2: number;
  color?: string;
  draw?: number;
}) {
  const end = x1 + (x2 - x1) * draw;
  return (
    <g opacity={draw > 0 ? 1 : 0} stroke={color} strokeWidth={6} strokeLinecap="round" fill="none">
      <path d={`M ${x1} ${y} H ${end}`} />
      <path d={`M ${end - 16} ${y - 14} L ${end} ${y} L ${end - 16} ${y + 14}`} />
    </g>
  );
}

/** 確認の問題の選択肢。x=1240..1840。答えは緑の ○、違う選択肢は赤の ✕。 */
export function Choices({
  items,
  amounts = [1, 1, 1],
  answerIndex,
  answer = 0,
  rejects = [0, 0, 0],
}: {
  items: readonly { id: string; lines: readonly string[] }[];
  amounts?: readonly number[];
  answerIndex: number;
  answer?: number;
  rejects?: readonly number[];
}) {
  return (
    <g>
      {items.map((choice, i) => (
        <Appear key={choice.id} x={1540} y={350 + i * 205} amount={amounts[i]}>
          <g opacity={i === answerIndex ? 1 : 1 - (rejects[i] ?? 0) * 0.4}>
            <rect x={-300} y={-80} width={600} height={160} rx={18} fill={colors.gray} />
            <circle cx={-252} r={25} fill={colors.ask} />
            <text x={-252} y={10} textAnchor="middle" fontSize={30} fontWeight={600} fill="white">
              {choice.id}
            </text>
            {choice.lines.map((line, row) => (
              <text
                key={line}
                x={-208}
                y={10 + (row - (choice.lines.length - 1) / 2) * 42}
                fontSize={28}
                fill={colors.ink}
              >
                {line}
              </text>
            ))}
          </g>
          {i === answerIndex ? (
            <Appear x={270} amount={answer}>
              <circle r={20} fill="none" stroke={GREEN} strokeWidth={5} />
            </Appear>
          ) : (
            <Cross x={270} amount={rejects[i] ?? 0} size={16} />
          )}
        </Appear>
      ))}
    </g>
  );
}
