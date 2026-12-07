import { Img } from "remotion";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import robot from "../../assets/art/robot.png";
import { Appear } from "./shared";

// 同じ名前は同じ色: 呼び出し・読む操作 = 青、フック = 紫、拒否 = 赤、強調 = ピンク。
export const colors = {
  call: "#2563EB",
  hook: "#8330C7",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  ink: "#0E0E10",
  deny: RED,
  ok: GREEN,
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

export function Robot({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <foreignObject x={x} y={y} width={size} height={size}>
      <Img src={robot} alt="" style={{ display: "block", width: size, height: size }} />
    </foreignObject>
  );
}

/** 原点は中央。文字の幅から札の幅を決める。 */
export function Chip({
  x,
  y,
  text,
  color,
  solid = false,
  font = 28,
  mono = false,
  amount = 1,
  opacity = 1,
}: {
  x: number;
  y: number;
  text: string;
  color: string;
  solid?: boolean;
  font?: number;
  mono?: boolean;
  amount?: number;
  opacity?: number;
}) {
  const w =
    Array.from(text).reduce((s, c) => s + (/[\x20-\x7e]/u.test(c) ? 0.6 : 1), 0) * font + 44;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-w / 2}
        y={-font * 0.95}
        width={w}
        height={font * 1.9}
        rx={14}
        fill={solid ? color : "white"}
        stroke={color}
        strokeWidth={4}
      />
      <text
        y={font * 0.35}
        textAnchor="middle"
        fontFamily={mono ? MONO : undefined}
        fontSize={font}
        fontWeight={600}
        fill={solid ? "white" : colors.ink}
      >
        {text}
      </text>
    </Appear>
  );
}

/** 注文の記録 (orders.json)。changed が 1 のとき書き換わった印を出す。 */
export function RecordCard({
  x,
  y,
  amount = 1,
  changed = 0,
  safe = 0,
}: {
  x: number;
  y: number;
  amount?: number;
  changed?: number;
  safe?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect x={-130} y={-90} width={260} height={180} rx={18} fill={colors.gray} />
      <rect x={-100} y={-60} width={120} height={10} rx={5} fill="white" />
      <rect x={-100} y={-34} width={190} height={10} rx={5} fill="white" />
      <rect x={-100} y={-8} width={160} height={10} rx={5} fill="white" />
      <text
        y={52}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={28}
        fontWeight={600}
        fill={colors.ink}
      >
        orders.json
      </text>
      <g opacity={changed}>
        <rect
          x={-142}
          y={-102}
          width={284}
          height={204}
          rx={24}
          fill="none"
          stroke={colors.deny}
          strokeWidth={5}
        />
        <Chip x={0} y={-112} text="書き換わった" color={colors.deny} solid font={24} />
      </g>
      <g opacity={safe}>
        <rect
          x={-142}
          y={-102}
          width={284}
          height={204}
          rx={24}
          fill="none"
          stroke={colors.ok}
          strokeWidth={5}
        />
        <Chip x={0} y={-112} text="変わらない" color={colors.ok} solid font={24} />
      </g>
    </Appear>
  );
}

export function Cross({
  x,
  y,
  amount = 1,
  size = 22,
}: {
  x: number;
  y: number;
  amount?: number;
  size?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <circle r={size + 12} fill="white" />
      <path
        d={`M ${-size} ${-size} L ${size} ${size} M ${size} ${-size} L ${-size} ${size}`}
        fill="none"
        stroke={colors.deny}
        strokeWidth={9}
        strokeLinecap="round"
      />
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

/** from から to へ向かう矢印。to の手前で止まる。 */
export function Arrow({
  from,
  to,
  color,
  draw = 1,
  width = 7,
}: {
  from: { x: number; y: number };
  to: { x: number; y: number };
  color: string;
  draw?: number;
  width?: number;
}) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const tip = { x: from.x + dx * draw, y: from.y + dy * draw };
  const head = 22;
  const hx = (a: number) => tip.x - ux * head + -uy * a;
  const hy = (a: number) => tip.y - uy * head + ux * a;
  return (
    <g
      opacity={draw > 0 ? 1 : 0}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={`M ${from.x} ${from.y} L ${tip.x} ${tip.y}`} />
      <path d={`M ${hx(14)} ${hy(14)} L ${tip.x} ${tip.y} L ${hx(-14)} ${hy(-14)}`} />
    </g>
  );
}

/** 実行の記録の行。 */
export function LogRow({
  y,
  text,
  tag,
  tagColor,
  amount = 1,
  frame = 0,
  tagAmount = 1,
}: {
  y: number;
  text: string;
  tag: string;
  tagColor: string;
  amount?: number;
  frame?: number;
  tagAmount?: number;
}) {
  return (
    <Appear y={y} amount={amount}>
      <rect
        x={1060}
        y={-34}
        width={800}
        height={68}
        rx={12}
        fill="white"
        stroke={colors.gray}
        strokeWidth={4}
      />
      <text x={1090} y={11} fontFamily={MONO} fontSize={30} fill={colors.ink}>
        {text}
      </text>
      <Chip x={1760} y={0} text={tag} color={tagColor} solid font={24} amount={tagAmount} />
      <rect
        x={1050}
        y={-42}
        width={820}
        height={84}
        rx={16}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </Appear>
  );
}

export type Choice = { id: string; lines: string[] };

// x=1240..1840。○・✕ は x=1790..1830。
export function Choices({
  choices,
  amounts = [1, 1, 1],
  answer = 0,
  rejects = [0, 0, 0],
}: {
  choices: Choice[];
  amounts?: readonly number[];
  answer?: number;
  rejects?: readonly number[];
}) {
  return (
    <g>
      {choices.map((choice, i) => (
        <Appear key={choice.id} x={1540} y={350 + i * 205} amount={amounts[i]}>
          <g opacity={i === 0 ? 1 : 1 - (rejects[i] ?? 0) * 0.6}>
            <rect x={-300} y={-80} width={600} height={160} rx={18} fill={colors.gray} />
            <circle cx={-252} r={25} fill={colors.hook} />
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
          {i === 0 ? (
            <Appear x={270} amount={answer}>
              <circle r={20} fill="none" stroke={colors.ok} strokeWidth={5} />
            </Appear>
          ) : (
            <Appear x={270} amount={rejects[i] ?? 0}>
              <path
                d="M -16 -16 L 16 16 M 16 -16 L -16 16"
                fill="none"
                stroke={colors.deny}
                strokeWidth={5}
                strokeLinecap="round"
              />
            </Appear>
          )}
        </Appear>
      ))}
    </g>
  );
}

/** フックの箱 (紫)。原点は中央。 */
export function HookBox({
  x,
  y,
  amount = 1,
  frame = 0,
  event = "PreToolUse",
  name = "denyEdit",
}: {
  x: number;
  y: number;
  amount?: number;
  frame?: number;
  event?: string;
  name?: string;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect x={-250} y={-70} width={500} height={140} rx={20} fill={colors.hook} />
      <text
        y={-8}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={36}
        fontWeight={600}
        fill="white"
      >
        {event}
      </text>
      <text y={40} textAnchor="middle" fontFamily={MONO} fontSize={30} fill="white">
        {name}
      </text>
      <rect
        x={-262}
        y={-82}
        width={524}
        height={164}
        rx={28}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </Appear>
  );
}

/** ツールの箱 (灰)。原点は中央。dim で薄くする。 */
export function ToolBox({
  x,
  y,
  text,
  amount = 1,
  dim = 0,
  frame = 0,
  width = 380,
}: {
  x: number;
  y: number;
  text: string;
  amount?: number;
  dim?: number;
  frame?: number;
  width?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount} opacity={1 - dim * 0.65}>
      <rect x={-width / 2} y={-55} width={width} height={110} rx={18} fill={colors.gray} />
      <text
        y={12}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={34}
        fontWeight={600}
        fill={colors.ink}
      >
        {text}
      </text>
      <rect
        x={-width / 2 - 12}
        y={-67}
        width={width + 24}
        height={134}
        rx={26}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </Appear>
  );
}

export const rungs = [
  { label: "フック", mono: false, color: colors.hook },
  { label: "拒否ルール", mono: false, color: colors.deny },
  { label: "確認ルール", mono: false, color: colors.gray },
  { label: "権限モード", mono: false, color: colors.gray },
  { label: "許可ルール", mono: false, color: colors.call },
  { label: "canUseTool", mono: true, color: colors.call },
];
export const rungY = (i: number) => 215 + i * 135;

export type RungTag = { text: string; color: string; amount: number };

/** 判定の 6 段。x=1180..1880。 */
export function Ladder({
  amounts = [1, 1, 1, 1, 1, 1],
  rings = [0, 0, 0, 0, 0, 0],
  dims = [0, 0, 0, 0, 0, 0],
  tags = [],
}: {
  amounts?: readonly number[];
  rings?: readonly number[];
  dims?: readonly number[];
  tags?: readonly (RungTag | undefined)[];
}) {
  return (
    <g>
      {rungs.map((rung, i) => {
        const tag = tags[i];
        return (
          <Appear
            key={rung.label}
            x={1180}
            y={rungY(i)}
            amount={amounts[i]}
            opacity={1 - dims[i] * 0.65}
          >
            <rect
              x={0}
              y={-48}
              width={700}
              height={96}
              rx={18}
              fill="white"
              stroke={rung.color}
              strokeWidth={5}
            />
            <circle cx={50} r={26} fill={rung.color === colors.gray ? "#8A8A96" : rung.color} />
            <text x={50} y={11} textAnchor="middle" fontSize={30} fontWeight={700} fill="white">
              {i + 1}
            </text>
            <text
              x={100}
              y={12}
              fontFamily={rung.mono ? MONO : undefined}
              fontSize={34}
              fontWeight={600}
              fill={colors.ink}
            >
              {rung.label}
            </text>
            <rect
              x={-8}
              y={-56}
              width={716}
              height={112}
              rx={24}
              fill="none"
              stroke={colors.accent}
              strokeWidth={4}
              opacity={rings[i]}
            />
            {tag ? (
              <Chip
                x={560}
                y={0}
                text={tag.text}
                color={tag.color}
                solid
                font={26}
                amount={tag.amount}
              />
            ) : null}
          </Appear>
        );
      })}
    </g>
  );
}

/** ラダーの左を進む呼び出しの札。row は 0 始まりの小数。 */
export function Token({ row, text, amount = 1 }: { row: number; text: string; amount?: number }) {
  return (
    <Chip
      x={1100}
      y={rungY(0) + row * 135}
      text={text}
      color={colors.accent}
      solid
      mono
      font={26}
      amount={amount}
    />
  );
}
