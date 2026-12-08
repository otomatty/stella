import { GREEN } from "../../../../../../../../remotion/lib/kit";
import { Appear } from "./shared";

// 名前と色の対応は動画 1 本で 2 色。画面に出す文字 = 紫 (返事の吹き出しと同じ)、止まった理由 = 青。強調はピンクの枠だけ。
export const colors = {
  text: "#8330C7",
  reason: "#2563EB",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  soft: "#F4F4F6",
  ink: "#0E0E10",
};

export const CUT_LINES = ["返品は、注文履歴の", "画面から申し込めます。", "届いた日から"] as const;
export const ASK_LINES = ["返品のしかたを", "教えてください"] as const;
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

/** 画面の状態札。原点は札の中心。 */
export function StatusPill({
  text,
  fill,
  color = "white",
  font = 28,
  amount = 1,
  focus = 0,
  opacity = 1,
  x = 0,
  y = 0,
  mark,
}: {
  text: string;
  fill: string;
  color?: string;
  font?: number;
  amount?: number;
  focus?: number;
  opacity?: number;
  x?: number;
  y?: number;
  mark?: "check";
}) {
  const width = widthOf(text, font) + 44 + (mark ? 34 : 0);
  const height = font + 22;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        rx={height / 2}
        fill={fill}
      />
      {mark === "check" ? (
        <path
          d={`M ${-width / 2 + 24} 0 l 7 8 l 13 -15`}
          fill="none"
          stroke={color}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}
      <text
        x={mark ? 17 : 0}
        y={font * 0.35}
        textAnchor="middle"
        fontSize={font}
        fontWeight={600}
        fill={color}
      >
        {text}
      </text>
      <Focus
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        radius={height / 2 + 5}
        amount={focus}
      />
    </Appear>
  );
}

export const donePill = { text: "完了", fill: GREEN, mark: "check" as const };
export const cutPill = { text: "途中まで", fill: colors.accent };

function Bubble({
  x,
  y,
  w,
  h,
  lines,
  fill,
  font,
  ink = "white",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  lines: readonly string[];
  fill: string;
  font: number;
  ink?: string;
}) {
  const step = font * 1.32;
  const top = y + (h - lines.length * step) / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={18} fill={fill} />
      {lines.map((line, row) => (
        <text
          key={line}
          x={x + w / 2}
          y={top + step * row + font * 0.95}
          textAnchor="middle"
          fontSize={font}
          fontWeight={600}
          fill={ink}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

/**
 * 注文サポートの画面。スマホの外形は x=PHONE.x..+w、y=PHONE.y..+h。
 * 返事の吹き出しは文の途中で終わり、末尾にピンクの切れ目の印を付けられる。
 */
export const PHONE = { x: 190, y: 150, w: 560, h: 740 };
export const SCREEN = { x: PHONE.x + 16, y: PHONE.y + 36, w: PHONE.w - 32, h: PHONE.h - 72 };
export const REPLY = { x: SCREEN.x + 30, y: SCREEN.y + 210, w: 420, h: 190 };
export const STATUS_AT = { x: REPLY.x + 118, y: REPLY.y + REPLY.h + 62 };

export function PhoneScreen({
  amount = 1,
  cut = 0,
  children,
}: {
  amount?: number;
  cut?: number;
  children?: React.ReactNode;
}) {
  const cutX = REPLY.x + REPLY.w - 22;
  const cutY = REPLY.y + REPLY.h - 66;
  return (
    <Appear x={PHONE.x + PHONE.w / 2} y={PHONE.y + PHONE.h / 2} amount={amount}>
      <g transform={`translate(${-(PHONE.x + PHONE.w / 2)} ${-(PHONE.y + PHONE.h / 2)})`}>
        <text
          x={PHONE.x + PHONE.w / 2}
          y={PHONE.y - 22}
          textAnchor="middle"
          fontSize={28}
          fill={colors.ink}
        >
          注文サポートの画面
        </text>
        <rect x={PHONE.x} y={PHONE.y} width={PHONE.w} height={PHONE.h} rx={44} fill="#1A1A1E" />
        <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} rx={28} fill="white" />
        <rect
          x={PHONE.x + PHONE.w / 2 - 42}
          y={PHONE.y + 12}
          width={84}
          height={8}
          rx={4}
          fill="#3A3A42"
        />
        <Bubble
          x={SCREEN.x + SCREEN.w - 30 - 300}
          y={SCREEN.y + 40}
          w={300}
          h={120}
          lines={ASK_LINES}
          fill={colors.gray}
          ink={colors.ink}
          font={30}
        />
        <Bubble {...REPLY} lines={CUT_LINES} fill={colors.text} font={30} />
        <path
          d={`M ${cutX} ${cutY} V ${cutY + 44}`}
          stroke={colors.accent}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <Focus x={cutX - 16} y={cutY - 8} width={32} height={60} amount={cut} radius={8} />
        {children}
      </g>
    </Appear>
  );
}
