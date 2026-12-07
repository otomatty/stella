import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import { Appear } from "./shared";

// 色は 3 色まで。接続できない = 紫、在庫 0 件 = 青。強調の枠だけピンク。
export const colors = {
  conn: "#8330C7",
  zero: "#2563EB",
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
        x={-width / 2 - 6}
        y={-height / 2 - 6}
        width={width + 12}
        height={height + 12}
        rx={16}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </Appear>
  );
}

/** ○ (正解) と ✕ (不正解)。中心が (x, y)。 */
export function Mark({ x, y, ok, amount }: { x: number; y: number; ok: boolean; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      {ok ? (
        <circle r={26} fill="none" stroke={GREEN} strokeWidth={6} />
      ) : (
        <path
          d="M -20 -20 L 20 20 M 20 -20 L -20 20"
          fill="none"
          stroke={RED}
          strokeWidth={6}
          strokeLinecap="round"
        />
      )}
    </Appear>
  );
}

/** 右向きの矢印。(x0, y) から (x1, y) へ、`draw` が 0 から 1 で伸びる。 */
export function RightArrow({
  x0,
  x1,
  y,
  draw,
}: {
  x0: number;
  x1: number;
  y: number;
  draw: number;
}) {
  const end = x0 + (x1 - x0) * draw;
  return (
    <g opacity={Math.min(1, draw * 5)}>
      <path d={`M ${x0} ${y} H ${end}`} stroke={colors.ink} strokeWidth={4} strokeLinecap="round" />
      <path
        d={`M ${end - 22} ${y - 12} L ${end} ${y} L ${end - 22} ${y + 12}`}
        fill="none"
        stroke={colors.ink}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

export const choices = [
  { id: "A", text: "正解の B を覚えて、同じ設問をもう一度解き直す", tag: "覚えるだけでは足りない" },
  {
    id: "B",
    text: "条件を控えて、失敗を返す単元で条件を変えて確かめる",
    tag: "条件から戻る先を選ぶ",
  },
  { id: "C", text: "正解率の低い領域を、最初からまとめて読み直す", tag: "条件が分からないまま" },
] as const;

const Y0 = 400;
const STEP = 190;

/** 復習の進め方の 3 択。x=210..1710、1 件の高さ 150。○・✕ は x=1660 に出る。 */
export function ReviewChoices({
  amounts = [1, 1, 1],
  marks = [0, 0, 0],
  tags = [0, 0, 0],
  dim = [0, 0, 0],
}: {
  amounts?: readonly number[];
  marks?: readonly number[];
  tags?: readonly number[];
  dim?: readonly number[];
}) {
  return (
    <g>
      {choices.map((c, i) => (
        <Appear
          key={c.id}
          x={960}
          y={Y0 + i * STEP}
          amount={amounts[i]}
          opacity={1 - dim[i] * 0.55}
        >
          <rect x={-750} y={-75} width={1500} height={150} rx={20} fill={colors.gray} />
          <circle cx={-690} r={30} fill={colors.conn} />
          <text x={-690} y={12} textAnchor="middle" fontSize={34} fontWeight={600} fill="white">
            {c.id}
          </text>
          <text x={-630} y={12} fontSize={34} fontWeight={600} fill={colors.ink}>
            {c.text}
          </text>
          <Pill x={470} y={0} text={c.tag} font={24} fill="white" amount={tags[i]} />
          <Mark x={700} y={0} ok={i === 1} amount={marks[i]} />
        </Appear>
      ))}
    </g>
  );
}
