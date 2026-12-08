import type { ReactNode } from "react";
import { Appear } from "./shared";

// 色は 3 色まで。status = 青、stop_reason = 紫、error = 赤。強調の枠だけピンク。
export const colors = {
  status: "#2563EB",
  stop: "#8330C7",
  error: "#E5342B",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  ink: "#0E0E10",
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

/** 半角を 0.6、全角を 1 として、文字の幅を見積もる。 */
export function textWidth(text: string, font: number) {
  return (
    Array.from(text).reduce((sum, char) => sum + (/[\x20-\x7e]/u.test(char) ? 0.6 : 1), 0) * font
  );
}

/** 文字を載せた角丸の札。中心が (x, y)。`frame` が 1 のとき、ピンクの枠で囲む。 */
export function Pill({
  x,
  y,
  text,
  font = 26,
  fill = colors.gray,
  color = colors.ink,
  mono = false,
  frame = 0,
  amount = 1,
  opacity = 1,
}: {
  x: number;
  y: number;
  text: string;
  font?: number;
  fill?: string;
  color?: string;
  mono?: boolean;
  frame?: number;
  amount?: number;
  opacity?: number;
}) {
  const width = textWidth(text, font) + 36;
  const height = font + 22;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect x={-width / 2} y={-height / 2} width={width} height={height} rx={12} fill={fill} />
      <text
        y={font * 0.35}
        textAnchor="middle"
        fontSize={font}
        fontWeight={600}
        fontFamily={mono ? MONO : undefined}
        fill={color}
      >
        {text}
      </text>
      <rect
        x={-width / 2 - 5}
        y={-height / 2 - 5}
        width={width + 10}
        height={height + 10}
        rx={15}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </Appear>
  );
}

// 応答の枠。中心 x=1380、上端 y=340。ヘッダー (青) と本体に分かれる。
export const FRAME = { x: 1380, top: 340, width: 720, header: 76, body: 340 };

/** 応答の枠。ヘッダーに HTTP の番号、本体に中身を置く。`children` は本体の左上を原点にする。 */
export function ResponseFrame({
  title,
  amount,
  badge,
  badgeColor,
  badgeAmount = 0,
  children,
}: {
  title: string;
  amount: number;
  badge: string;
  badgeColor: string;
  badgeAmount?: number;
  children?: ReactNode;
}) {
  const left = FRAME.x - FRAME.width / 2;
  return (
    <Appear x={FRAME.x} y={FRAME.top + 180} amount={amount}>
      <g transform={`translate(${-FRAME.x} ${-(FRAME.top + 180)})`}>
        <rect
          x={left}
          y={FRAME.top}
          width={FRAME.width}
          height={FRAME.header + FRAME.body}
          rx={18}
          fill="white"
          stroke={colors.gray}
          strokeWidth={4}
        />
        <path
          d={`M ${left} ${FRAME.top + FRAME.header} V ${FRAME.top + 18} Q ${left} ${FRAME.top} ${left + 18} ${FRAME.top} H ${left + FRAME.width - 18} Q ${left + FRAME.width} ${FRAME.top} ${left + FRAME.width} ${FRAME.top + 18} V ${FRAME.top + FRAME.header} Z`}
          fill={colors.status}
        />
        <text
          x={left + 30}
          y={FRAME.top + 50}
          fontSize={36}
          fontWeight={700}
          fill="white"
          fontFamily={MONO}
        >
          {title}
        </text>
        <Pill
          x={left + FRAME.width - 92}
          y={FRAME.top + FRAME.header / 2}
          text={badge}
          font={26}
          fill="white"
          color={badgeColor}
          amount={badgeAmount}
        />
        <g transform={`translate(${left} ${FRAME.top + FRAME.header})`}>{children}</g>
      </g>
    </Appear>
  );
}

/** 上のリクエストの札。`value` があれば max_tokens の値を載せる。 */
export function RequestCard({
  amount,
  value,
  frame = 0,
}: {
  amount: number;
  value?: string;
  frame?: number;
}) {
  const w = 440;
  const h = 100;
  return (
    <Appear x={FRAME.x} y={175} amount={amount}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill={colors.gray} />
      <text x={-w / 2 + 24} y={-10} fontSize={22} fill={colors.ink}>
        リクエスト
      </text>
      {value ? (
        <text
          x={-w / 2 + 24}
          y={30}
          fontSize={30}
          fontWeight={600}
          fontFamily={MONO}
          fill={colors.ink}
        >
          {value}
        </text>
      ) : null}
      <rect
        x={-w / 2 - 6}
        y={-h / 2 - 6}
        width={w + 12}
        height={h + 12}
        rx={20}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </Appear>
  );
}

/** リクエスト → 応答の矢印 (上から下)。 */
export function DownArrow({ amount }: { amount: number }) {
  return (
    <g opacity={amount}>
      <path d={`M ${FRAME.x} 240 V 322`} stroke={colors.ink} strokeWidth={4} fill="none" />
      <path
        d={`M ${FRAME.x - 12} 308 L ${FRAME.x} 330 L ${FRAME.x + 12} 308`}
        stroke={colors.ink}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** 応答の右を回って、リクエストへ戻る矢印。`draw` が 0 から 1 で線が伸びる。 */
export function LoopArrow({ draw, label = "送り直し" }: { draw: number; label?: string }) {
  const x0 = FRAME.x + FRAME.width / 2;
  const x1 = x0 + 70;
  const y0 = FRAME.top + 230;
  const y1 = 175;
  const xe = FRAME.x + 220 + 8;
  return (
    <g opacity={Math.min(1, draw * 6)}>
      <path
        d={`M ${x0} ${y0} H ${x1} V ${y1} H ${xe}`}
        fill="none"
        stroke={colors.ink}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray="1 1"
        strokeDashoffset={1 - draw}
      />
      <path
        d={`M ${xe + 22} ${y1 - 12} L ${xe} ${y1} L ${xe + 22} ${y1 + 12}`}
        fill="none"
        stroke={colors.ink}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={draw > 0.97 ? 1 : 0}
      />
      <Pill x={x1} y={(y0 + y1) / 2} text={label} font={24} fill="white" amount={draw} />
    </g>
  );
}
