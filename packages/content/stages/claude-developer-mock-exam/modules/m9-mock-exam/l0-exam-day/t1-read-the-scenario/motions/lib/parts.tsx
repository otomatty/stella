import { Img } from "remotion";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import customer from "../../assets/art/customer.png";
import robot from "../../assets/art/robot.png";
import { Appear } from "./shared";

// 色: 場面の条件 = 青、選択肢の記号 = 紫、強調の枠だけピンク。
export const colors = {
  cond: "#2563EB",
  option: "#8330C7",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  ink: "#0E0E10",
  ok: GREEN,
  ng: RED,
};

/** 半角を 0.6、全角を 1 として、文字の幅を見積もる。 */
export function textWidth(text: string, font: number) {
  return (
    Array.from(text).reduce((sum, char) => sum + (/[\x20-\x7e]/u.test(char) ? 0.6 : 1), 0) * font
  );
}

export function Art({
  src,
  x,
  y,
  size,
  amount = 1,
}: {
  src: string;
  x: number;
  y: number;
  size: number;
  amount?: number;
}) {
  return (
    <g opacity={amount}>
      <foreignObject x={x} y={y} width={size} height={size}>
        <Img src={src} alt="" style={{ display: "block", width: size, height: size }} />
      </foreignObject>
    </g>
  );
}

export { customer, robot };

/** 文字を載せた角丸の札。中心が (x, y)。 */
export function Pill({
  x,
  y,
  text,
  font = 28,
  fill = colors.gray,
  color = colors.ink,
  amount = 1,
}: {
  x: number;
  y: number;
  text: string;
  font?: number;
  fill?: string;
  color?: string;
  amount?: number;
}) {
  const width = textWidth(text, font) + 36;
  const height = font + 22;
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect x={-width / 2} y={-height / 2} width={width} height={height} rx={12} fill={fill} />
      <text y={font * 0.35} textAnchor="middle" fontSize={font} fontWeight={600} fill={color}>
        {text}
      </text>
    </Appear>
  );
}

const FONT = 40;
const X0 = 210;
const LINES: { y: number; segs: { t: string; cond?: 0 | 1 }[] }[] = [
  {
    y: 195,
    segs: [
      { t: "注文サポートの画面で、" },
      { t: "お客さんが返事を待っています", cond: 0 },
      { t: "。" },
    ],
  },
  {
    y: 265,
    segs: [
      { t: "返事が" },
      { t: "出始めるまで、お客さんを待たせたくありません", cond: 1 },
      { t: "。" },
    ],
  },
  { y: 335, segs: [{ t: "最も適切な対応は、どれですか？" }] },
];

/** 問題文のカード (x=160..1760, y=110..380)。条件の 2 か所を青で強調できる。 */
export function ProblemCard({
  hl = [0, 0],
  frame = [0, 0],
  tags = 0,
  amount = 1,
}: {
  hl?: readonly number[];
  frame?: readonly number[];
  tags?: number;
  amount?: number;
}) {
  return (
    <g opacity={amount}>
      <rect
        x={160}
        y={110}
        width={1600}
        height={270}
        rx={24}
        fill="white"
        stroke={colors.gray}
        strokeWidth={4}
      />
      {LINES.map((line) => {
        let x = X0;
        return (
          <g key={line.y}>
            {line.segs.map((seg) => {
              const w = Array.from(seg.t).length * FONT;
              const sx = x;
              x += w;
              const h = seg.cond === undefined ? 0 : (hl[seg.cond] ?? 0);
              const f = seg.cond === undefined ? 0 : (frame[seg.cond] ?? 0);
              return (
                <g key={seg.t}>
                  {seg.cond !== undefined ? (
                    <>
                      <rect
                        x={sx - 2}
                        y={line.y - 40}
                        width={w + 4}
                        height={58}
                        rx={8}
                        fill={colors.cond}
                        opacity={0.14 * h}
                      />
                      <rect
                        x={sx - 6}
                        y={line.y - 44}
                        width={w + 12}
                        height={66}
                        rx={10}
                        fill="none"
                        stroke={colors.accent}
                        strokeWidth={4}
                        opacity={f}
                      />
                    </>
                  ) : null}
                  <text
                    x={sx}
                    y={line.y}
                    fontSize={FONT}
                    fontWeight={600}
                    fill={h > 0.5 ? colors.cond : colors.ink}
                  >
                    {seg.t}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
      <Pill x={1590} y={185} text="場面の条件" fill={colors.cond} color="white" amount={tags} />
      <Pill x={1590} y={255} text="場面の条件" fill={colors.cond} color="white" amount={tags} />
    </g>
  );
}

export type Option = { id: string; text: string };

/** 選択肢の行 (中心 x=960、幅 1600、高さ 140)。○・✕ は x=1660 に出る。 */
export function Rows({
  items,
  y0,
  step,
  font = 36,
  amounts,
  marks = [],
  tags = [],
  tagTexts = [],
  dim = [],
  frame = [],
}: {
  items: readonly Option[];
  y0: number;
  step: number;
  font?: number;
  amounts?: readonly number[];
  marks?: readonly number[];
  tags?: readonly number[];
  tagTexts?: readonly string[];
  dim?: readonly number[];
  frame?: readonly number[];
}) {
  return (
    <g>
      {items.map((it, i) => {
        const y = y0 + i * step;
        const ok = i === 0;
        return (
          <Appear
            key={it.id}
            x={960}
            y={y}
            amount={amounts?.[i] ?? 1}
            opacity={1 - (dim[i] ?? 0) * 0.55}
          >
            <rect x={-800} y={-70} width={1600} height={140} rx={20} fill={colors.gray} />
            <rect
              x={-806}
              y={-76}
              width={1612}
              height={152}
              rx={24}
              fill="none"
              stroke={colors.accent}
              strokeWidth={4}
              opacity={frame[i] ?? 0}
            />
            <circle cx={-740} r={32} fill={colors.option} />
            <text x={-740} y={13} textAnchor="middle" fontSize={36} fontWeight={600} fill="white">
              {it.id}
            </text>
            <text x={-680} y={font * 0.36} fontSize={font} fontWeight={600} fill={colors.ink}>
              {it.text}
            </text>
            {tagTexts[i] ? (
              <Pill x={470} y={0} text={tagTexts[i]} fill="white" amount={tags[i] ?? 0} />
            ) : null}
            <Appear x={700} amount={marks[i] ?? 0}>
              {ok ? (
                <circle r={26} fill="none" stroke={colors.ok} strokeWidth={6} />
              ) : (
                <path
                  d="M -20 -20 L 20 20 M 20 -20 L -20 20"
                  fill="none"
                  stroke={colors.ng}
                  strokeWidth={6}
                  strokeLinecap="round"
                />
              )}
            </Appear>
          </Appear>
        );
      })}
    </g>
  );
}

export const problemOptions: Option[] = [
  { id: "A", text: "ストリーミングで、届いた分から順に画面へ出す" },
  { id: "B", text: "Message Batches API に送り、結果が出たら表示する" },
  { id: "C", text: "同期で送り、完成した返事を受け取ってから画面へ出す" },
];

export const basisOptions: Option[] = [
  { id: "ア", text: "待たせない条件に、届いた分から出せる点が合う" },
  { id: "イ", text: "安く済ませる条件に、半額になる点が合う" },
  { id: "ウ", text: "どれも動くので、広く使われる機能を選ぶ" },
];
