import { Img } from "remotion";
import robot from "../../assets/art/robot.png";
import { Appear } from "./shared";

export const colors = {
  user: "#2563EB",
  assistant: "#8330C7",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  ink: "#0E0E10",
  muted: "#5C5C66",
  faint: "#BDBDC6",
};

/** stop_reason の値ごとの色。コードの下線・札・行き先の枠で同じ色を使う。 */
export const reasonColors = {
  end_turn: "#2563EB",
  max_tokens: "#8330C7",
  refusal: "#D97706",
} as const;
export type Reason = keyof typeof reasonColors;

export const replies: readonly { reason: Reason; lines: readonly [string, string] }[] = [
  { reason: "end_turn", lines: ["返品は、注文履歴の画面から", "8日以内に申し込めます。"] },
  { reason: "max_tokens", lines: ["返品は、注文履歴の画面から", "申し込めます。届いた日から"] },
  { reason: "refusal", lines: ["その内容には、", "お答えできません。"] },
];

const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';
const monoWidth = (text: string, font: number) =>
  Array.from(text).reduce((sum, c) => sum + (/[\x20-\x7e]/u.test(c) ? 0.6 : 1), 0) * font;

/** 応答のカード。原点はカードの中心。札 (tab) はカードの左上の上に付く。 */
export function ReplyCard({
  lines,
  tab,
  tabColor,
  tabAmount = 1,
  width = 380,
  font = 26,
  body = true,
}: {
  lines: readonly string[];
  tab?: string;
  tabColor?: string;
  tabAmount?: number;
  width?: number;
  font?: number;
  body?: boolean;
}) {
  const height = Math.round(width * 0.33);
  const tabFont = Math.round(font * 0.78);
  const tabHeight = Math.round(tabFont * 1.7);
  const tabWidth = tab ? monoWidth(tab, tabFont) + 28 : 0;
  return (
    <g>
      {tab ? (
        <g opacity={tabAmount}>
          <rect
            x={-width / 2}
            y={-height / 2 - tabHeight}
            width={tabWidth}
            height={tabHeight + 12}
            rx={tabHeight / 4}
            fill={tabColor}
          />
          <text
            x={-width / 2 + 14}
            y={-height / 2 - tabHeight / 2 + tabFont * 0.35}
            fontFamily={MONO}
            fontSize={tabFont}
            fontWeight={700}
            fill="white"
            xmlSpace="preserve"
          >
            {tab}
          </text>
        </g>
      ) : null}
      {body ? (
        <rect
          x={-width / 2}
          y={-height / 2}
          width={width}
          height={height}
          rx={14}
          fill={colors.gray}
        />
      ) : null}
      {lines.map((line, row) => (
        <text
          key={line}
          x={0}
          y={font * 0.35 + (row - (lines.length - 1) / 2) * font * 1.3}
          textAnchor="middle"
          fontSize={font}
          fontWeight={600}
          fill={colors.ink}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

export const cardHeight = (width: number) => Math.round(width * 0.33);

/** 矢印 (横線と矢じり)。 */
export function Arrow({
  x1,
  x2,
  y,
  amount = 1,
  color = colors.muted,
}: {
  x1: number;
  x2: number;
  y: number;
  amount?: number;
  color?: string;
}) {
  const tip = x1 + (x2 - x1) * amount;
  return (
    <g opacity={Math.min(1, amount * 3)}>
      <path d={`M ${x1} ${y} H ${tip}`} stroke={color} strokeWidth={5} strokeLinecap="round" />
      <path
        d={`M ${tip - 16} ${y - 13} L ${tip} ${y} L ${tip - 16} ${y + 13}`}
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

/** 机の上の応答係 (ロボット)。原点は天板中央の上面。 */
export function Desk({ width = 640 }: { width?: number }) {
  const scale = 0.9;
  const size = 1024 * scale;
  return (
    <g>
      <foreignObject x={-size / 2} y={-785 * scale} width={size} height={size}>
        <Img src={robot} alt="" style={{ display: "block", width: size, height: size }} />
      </foreignObject>
      <rect x={-width / 2 + 24} y={20} width={width - 48} height={122} rx={16} fill={colors.gray} />
      <rect x={-width / 2} width={width} height={30} rx={15} fill={colors.gray} />
      <text y={94} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.muted}>
        Claude
      </text>
    </g>
  );
}

export { Appear };
