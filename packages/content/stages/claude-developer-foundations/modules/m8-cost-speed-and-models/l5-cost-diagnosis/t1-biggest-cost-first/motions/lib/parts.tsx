import { GREEN } from "../../../../../../../../remotion/lib/kit";
import { Appear } from "./shared";

// 名前と色の対応は動画 1 本で 3 色。通常入力 = 青、キャッシュ = 灰、出力 = 紫。強調はピンクの枠だけ。
export const colors = {
  input: "#2563EB",
  inputTint: "#9DB7F4",
  cache: "#5C5C66",
  cacheTint: "#B9B9C2",
  output: "#8330C7",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  soft: "#F4F4F6",
  ink: "#0E0E10",
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

/** 半角を 0.6、全角を 1 として、文字の幅を見積もる。 */
export function textWidth(text: string, font: number) {
  return (
    Array.from(text).reduce((sum, char) => sum + (/[\x20-\x7e]/u.test(char) ? 0.6 : 1), 0) * font
  );
}

export type ItemId = "input" | "write" | "read" | "output";

// 1,000 件の合計。単価は例として、通常入力 100 万トークンを 1 ドルにそろえる。
export const ITEMS: readonly {
  id: ItemId;
  label: string;
  tokens: string;
  man: number;
  times: string;
  cost: number;
  costText: string;
  color: string;
}[] = [
  {
    id: "input",
    label: "通常入力",
    tokens: "800 万",
    man: 800,
    times: "1",
    cost: 8,
    costText: "8 ドル",
    color: colors.input,
  },
  {
    id: "write",
    label: "キャッシュの書き込み",
    tokens: "80 万",
    man: 80,
    times: "1.25",
    cost: 1,
    costText: "1 ドル",
    color: colors.cache,
  },
  {
    id: "read",
    label: "キャッシュの読み込み",
    tokens: "100 万",
    man: 100,
    times: "0.1",
    cost: 0.1,
    costText: "0.10 ドル",
    color: colors.cache,
  },
  {
    id: "output",
    label: "出力",
    tokens: "40 万",
    man: 40,
    times: "5",
    cost: 2,
    costText: "2 ドル",
    color: colors.output,
  },
];

export const CODE_LINES = [
  "// 1,000 件の合計",
  '"usage": {',
  '  "input_tokens": 8000000,',
  '  "cache_creation_input_tokens": 800000,',
  '  "cache_read_input_tokens": 1000000,',
  '  "output_tokens": 400000',
  "}",
];

/** 枠の外側にピンクの縁を描く。 */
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

/** 文字を載せた角丸の札。左上が (x, y)。 */
export function Tag({
  x,
  y,
  text,
  font = 26,
  fill = "white",
  color = colors.ink,
  stroke = colors.gray,
  amount = 1,
}: {
  x: number;
  y: number;
  text: string;
  font?: number;
  fill?: string;
  color?: string;
  stroke?: string;
  amount?: number;
}) {
  const width = textWidth(text, font) + 36;
  const height = font + 24;
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect
        width={width}
        height={height}
        rx={height / 2}
        fill={fill}
        stroke={stroke}
        strokeWidth={4}
      />
      <text
        x={width / 2}
        y={height / 2 + font * 0.35}
        textAnchor="middle"
        fontSize={font}
        fontWeight={600}
        fill={color}
      >
        {text}
      </text>
    </Appear>
  );
}

export function QuestionMark({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <text textAnchor="middle" fontSize={190} fontWeight={700} fill={colors.accent}>
        ?
      </text>
    </Appear>
  );
}

/** 順位の丸い札。中心が (x, y)。 */
export function Rank({
  x,
  y,
  n,
  amount,
  fill = colors.ink,
}: {
  x: number;
  y: number;
  n: number;
  amount: number;
  fill?: string;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <circle r={26} fill={fill} />
      <text y={11} textAnchor="middle" fontSize={32} fontWeight={700} fill="white">
        {n}
      </text>
    </Appear>
  );
}

/** 費用の内訳の表。問題と答えの場面で同じ値を使う。中心の左上が (x, y)。 */
export const MONTH_B = [
  { id: "input" as const, label: "通常入力", cost: 1.5, text: "1.50 ドル", color: colors.input },
  {
    id: "write" as const,
    label: "キャッシュの書き込み",
    cost: 0.8,
    text: "0.80 ドル",
    color: colors.cache,
  },
  {
    id: "read" as const,
    label: "キャッシュの読み込み",
    cost: 0.4,
    text: "0.40 ドル",
    color: colors.cache,
  },
  { id: "output" as const, label: "出力", cost: 6, text: "6.00 ドル", color: colors.output },
];

export const CARD = { x: 150, y: 190, w: 840, h: 640 };

export function MonthCard({
  amount,
  focusOutput = 0,
  note = 1,
}: {
  amount: number;
  focusOutput?: number;
  note?: number;
}) {
  const rowY = (i: number) => CARD.y + 190 + i * 112;
  const scale = 78;
  return (
    <Appear x={CARD.x + CARD.w / 2} y={CARD.y + CARD.h / 2} amount={amount}>
      <g transform={`translate(${-(CARD.x + CARD.w / 2)} ${-(CARD.y + CARD.h / 2)})`}>
        <rect
          x={CARD.x}
          y={CARD.y}
          width={CARD.w}
          height={CARD.h}
          rx={24}
          fill="white"
          stroke={colors.gray}
          strokeWidth={5}
        />
        <text x={CARD.x + 40} y={CARD.y + 66} fontSize={34} fontWeight={700} fill={colors.ink}>
          別の月の費用の内訳
        </text>
        <text x={CARD.x + 40} y={CARD.y + 112} fontSize={26} fill={colors.cache} opacity={note}>
          利用者が待つ画面の処理
        </text>
        {MONTH_B.map((item, i) => (
          <g key={item.id}>
            <text x={CARD.x + 40} y={rowY(i)} fontSize={28} fontWeight={600} fill={item.color}>
              {item.label}
            </text>
            <rect
              x={CARD.x + 40}
              y={rowY(i) + 16}
              width={Math.max(8, item.cost * scale)}
              height={44}
              rx={8}
              fill={item.color}
            />
            <text
              x={CARD.x + 40 + Math.max(8, item.cost * scale) + 20}
              y={rowY(i) + 52}
              fontSize={32}
              fontWeight={700}
              fill={colors.ink}
            >
              {item.text}
            </text>
          </g>
        ))}
        <Focus
          x={CARD.x + 28}
          y={rowY(3) - 36}
          width={CARD.w - 56}
          height={104}
          amount={focusOutput}
        />
      </g>
    </Appear>
  );
}

export const DOWN = GREEN;
