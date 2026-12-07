import { Appear } from "./shared";

// 名前と色の対応は動画 1 本で 3 色。手引き (入力) = 青、キャッシュ = 灰、バッチ = 紫。強調はピンクの枠だけ。
export const colors = {
  guide: "#2563EB",
  cache: "#5C5C66",
  batch: "#8330C7",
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

export const SETUP_CODE = [
  '"system": [{',
  '  "type": "text",',
  '  "text": "<分類の手引き>",',
  '  "cache_control": {',
  '    "type": "ephemeral"',
  "  }",
  "}]",
];

export const RESULT_CODE = [
  '"custom_id": "q-0001",',
  '"usage": {',
  '  "cache_read_input_tokens": 6400',
  "}",
  '"custom_id": "q-0002",',
  '"usage": {',
  '  "cache_creation_input_tokens": 6400',
  "}",
];

/** 問い合わせ 1 件のカード。手引き (青) と問い合わせ (灰)。左上が (x, y)。 */
export function RequestCard({
  x,
  y,
  id,
  amount = 1,
  flag = 0,
  kind,
  kindAmount = 0,
}: {
  x: number;
  y: number;
  id: string;
  amount?: number;
  flag?: number;
  kind?: "read" | "write";
  kindAmount?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect width={600} height={210} rx={20} fill="white" stroke={colors.gray} strokeWidth={5} />
      <text x={30} y={50} fontFamily={MONO} fontSize={28} fontWeight={600} fill={colors.ink}>
        {id}
      </text>
      <rect x={30} y={76} width={400} height={58} rx={10} fill={colors.guide} />
      <text x={230} y={115} textAnchor="middle" fontSize={28} fontWeight={600} fill="white">
        分類の手引き
      </text>
      <rect x={30} y={146} width={400} height={42} rx={10} fill={colors.gray} />
      <text x={230} y={177} textAnchor="middle" fontSize={24} fill={colors.ink}>
        問い合わせ
      </text>
      <Tag
        x={446}
        y={79}
        text="cache"
        font={22}
        fill={colors.cache}
        color="white"
        stroke={colors.cache}
        amount={flag}
      />
      {kind ? (
        <Tag
          x={400}
          y={14}
          text={kind === "read" ? "読み込み" : "書き込み"}
          font={24}
          fill={kind === "read" ? colors.cache : "white"}
          color={kind === "read" ? "white" : colors.ink}
          stroke={colors.cache}
          amount={kindAmount}
        />
      ) : null}
    </Appear>
  );
}

export const RUNS = [
  { id: "q-0001", kind: "read" as const },
  { id: "q-0002", kind: "write" as const },
  { id: "q-0003", kind: "write" as const },
];
