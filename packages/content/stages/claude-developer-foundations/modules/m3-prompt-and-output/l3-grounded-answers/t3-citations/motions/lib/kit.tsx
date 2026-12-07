import type { ReactNode } from "react";
import { Img } from "remotion";
import { CodePane } from "../../../../../../../../remotion/lib/code-pane";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import customer from "../../assets/art/customer.png";
import robot from "../../assets/art/robot.png";
import { Appear } from "./shared";

export const colors = {
  blue: "#2563EB",
  violet: "#8330C7",
  accent: "#E62F9A",
  amber: "#D97706",
  green: GREEN,
  red: RED,
  gray: "#DDDDE2",
  paper: "#F3F3F6",
  ink: "#0E0E10",
  muted: "#5C5C66",
  faint: "#BDBDC6",
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

export const monoWidth = (text: string, font: number) =>
  Array.from(text).reduce((sum, c) => sum + (/[\x20-\x7e]/u.test(c) ? 0.6 : 1), 0) * font;

function Art({ src, size }: { src: string; size: number }) {
  return (
    <foreignObject x={-size / 2} y={-size / 2} width={size} height={size}>
      <Img src={src} alt="" style={{ display: "block", width: size, height: size }} />
    </foreignObject>
  );
}

/** 原点は絵の中心。 */
export const Robot = ({ size = 360 }: { size?: number }) => <Art src={robot} size={size} />;
export const Customer = ({ size = 360 }: { size?: number }) => <Art src={customer} size={size} />;

export const lineBox = (count: number, font: number) => Math.round(count * font * 1.4 + 36);

/** 吹き出し。原点は中心。 */
export function Bubble({
  width,
  lines,
  color = colors.blue,
  font = 32,
  textColor = "white",
  mono = false,
}: {
  width: number;
  lines: readonly string[];
  color?: string;
  font?: number;
  textColor?: string;
  mono?: boolean;
}) {
  const height = lineBox(lines.length, font);
  return (
    <g>
      <rect x={-width / 2} y={-height / 2} width={width} height={height} rx={22} fill={color} />
      {lines.map((line, row) => (
        <text
          key={line}
          y={font * 0.35 + (row - (lines.length - 1) / 2) * font * 1.4}
          textAnchor="middle"
          fontSize={font}
          fontWeight={600}
          fontFamily={mono ? MONO : undefined}
          fill={textColor}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

/** 札 (小さな角丸)。原点は左端の中心。幅を返す関数も使える。 */
export function Pill({
  text,
  color,
  font = 26,
  mono = true,
}: {
  text: string;
  color: string;
  font?: number;
  mono?: boolean;
}) {
  const width = (mono ? monoWidth(text, font) : text.length * font) + 28;
  const height = Math.round(font * 1.7);
  return (
    <g>
      <rect y={-height / 2} width={width} height={height} rx={height / 4} fill={color} />
      <text
        x={14}
        y={font * 0.35}
        fontFamily={mono ? MONO : undefined}
        fontSize={font}
        fontWeight={700}
        fill="white"
        xmlSpace="preserve"
      >
        {text}
      </text>
    </g>
  );
}

export const pillWidth = (text: string, font = 26, mono = true) =>
  (mono ? monoWidth(text, font) : text.length * font) + 28;

/** 丸の印 (○ か ✕)。原点は中心。 */
export function Mark({ ok, r = 22 }: { ok: boolean; r?: number }) {
  return ok ? (
    <g>
      <circle r={r} fill={GREEN} />
      <path
        d={`M ${-r * 0.45} 0 L ${-r * 0.12} ${r * 0.36} L ${r * 0.5} ${-r * 0.36}`}
        fill="none"
        stroke="white"
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  ) : (
    <g>
      <circle r={r} fill={RED} />
      <path
        d={`M ${-r * 0.4} ${-r * 0.4} L ${r * 0.4} ${r * 0.4} M ${r * 0.4} ${-r * 0.4} L ${-r * 0.4} ${r * 0.4}`}
        fill="none"
        stroke="white"
        strokeWidth={5}
        strokeLinecap="round"
      />
    </g>
  );
}

export function Question({ size = 30 }: { size?: number }) {
  return (
    <g>
      <circle r={size} fill={colors.accent} />
      <text y={size * 0.45} textAnchor="middle" fontSize={size * 1.3} fontWeight={700} fill="white">
        ?
      </text>
    </g>
  );
}

export type Row = { text: string; color?: string; amount?: number; dim?: number };
export const ROW_H = 52;
export const sheetHeight = (count: number) => 74 + count * ROW_H + 18;
/** 行の中心の y (原点はシートの中心)。 */
export const rowY = (index: number, count: number) =>
  -sheetHeight(count) / 2 + 74 + index * ROW_H + ROW_H / 2;

/** 資料のシート。原点は中心。色つきの行は、その色で帯を引く。 */
export function Sheet({
  width,
  title,
  rows,
  font = 26,
  titleColor = colors.muted,
}: {
  width: number;
  title: string;
  rows: readonly Row[];
  font?: number;
  titleColor?: string;
}) {
  const height = sheetHeight(rows.length);
  return (
    <g>
      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        rx={18}
        fill={colors.paper}
        stroke={colors.faint}
        strokeWidth={3}
      />
      <text
        x={-width / 2 + 28}
        y={-height / 2 + 46}
        fontSize={28}
        fontWeight={700}
        fill={titleColor}
      >
        {title}
      </text>
      {rows.map((row, i) => {
        const y = rowY(i, rows.length);
        const amount = row.amount ?? 0;
        return (
          <g key={row.text}>
            {row.color ? (
              <g opacity={amount}>
                <rect
                  x={-width / 2 + 14}
                  y={y - ROW_H / 2 + 4}
                  width={width - 28}
                  height={ROW_H - 8}
                  rx={10}
                  fill={row.color}
                  opacity={0.2}
                />
                <rect
                  x={-width / 2 + 14}
                  y={y - ROW_H / 2 + 4}
                  width={7}
                  height={ROW_H - 8}
                  rx={3}
                  fill={row.color}
                />
              </g>
            ) : null}
            <text
              x={-width / 2 + 40}
              y={y + font * 0.35}
              fontSize={font}
              fill={colors.ink}
              opacity={1 - (row.dim ?? 0) * 0.65}
            >
              {row.text}
            </text>
          </g>
        );
      })}
    </g>
  );
}

/** 返事のカード。原点は中心。色の枠と、右上の印を足せる。 */
export function Card({
  width,
  lines,
  font = 28,
  fill = colors.gray,
  textColor = colors.ink,
  stroke,
  strokeAmount = 1,
  mark,
  markAmount = 1,
  mono = false,
}: {
  width: number;
  lines: readonly string[];
  font?: number;
  fill?: string;
  textColor?: string;
  stroke?: string;
  strokeAmount?: number;
  mark?: boolean;
  markAmount?: number;
  mono?: boolean;
}) {
  const height = lineBox(lines.length, font) + 8;
  return (
    <g>
      <rect x={-width / 2} y={-height / 2} width={width} height={height} rx={16} fill={fill} />
      {stroke ? (
        <rect
          x={-width / 2}
          y={-height / 2}
          width={width}
          height={height}
          rx={16}
          fill="none"
          stroke={stroke}
          strokeWidth={6}
          opacity={strokeAmount}
        />
      ) : null}
      {lines.map((line, row) => (
        <text
          key={line}
          y={font * 0.35 + (row - (lines.length - 1) / 2) * font * 1.4}
          textAnchor="middle"
          fontSize={font}
          fontWeight={600}
          fontFamily={mono ? MONO : undefined}
          fill={textColor}
        >
          {line}
        </text>
      ))}
      {mark === undefined ? null : (
        <g transform={`translate(${width / 2 - 8} ${-height / 2 + 4}) scale(${markAmount})`}>
          <Mark ok={mark} />
        </g>
      )}
    </g>
  );
}

/** 矢印 (横か縦に、始点から終点へ伸びる)。 */
export function Arrow({
  x1,
  y1,
  x2,
  y2,
  amount = 1,
  color = colors.muted,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  amount?: number;
  color?: string;
}) {
  const tx = x1 + (x2 - x1) * amount;
  const ty = y1 + (y2 - y1) * amount;
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = (a: number) => `${tx - 18 * Math.cos(angle + a)} ${ty - 18 * Math.sin(angle + a)}`;
  return (
    <g opacity={Math.min(1, amount * 3)}>
      <path
        d={`M ${x1} ${y1} L ${tx} ${ty}`}
        stroke={color}
        strokeWidth={5}
        strokeLinecap="round"
      />
      <path
        d={`M ${head(0.5)} L ${tx} ${ty} L ${head(-0.5)}`}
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

// ---- 確認の問題 (左に場面、右に選択肢 A・B・C) ----
export type QuizData = {
  sceneLabel: string;
  scene: readonly string[];
  extraLabel: string;
  choices: readonly [readonly string[], readonly string[], readonly string[]];
  answer: 0 | 1 | 2;
};
const IDS = ["A", "B", "C"] as const;
const CH = { x: 1450, y0: 270, gap: 215, width: 780, height: 190 };

export function Choices({
  data,
  amounts = [1, 1, 1],
  answerAmount = 0,
  rejects = [0, 0, 0],
}: {
  data: QuizData;
  amounts?: readonly number[];
  answerAmount?: number;
  rejects?: readonly number[];
}) {
  return (
    <g>
      {data.choices.map((lines, i) => (
        <Appear key={IDS[i]} x={CH.x} y={CH.y0 + i * CH.gap} amount={amounts[i]}>
          <g opacity={data.answer === i ? 1 : 1 - rejects[i] * 0.4}>
            <rect
              x={-CH.width / 2}
              y={-CH.height / 2}
              width={CH.width}
              height={CH.height}
              rx={18}
              fill={colors.gray}
            />
            <circle cx={-CH.width / 2 + 50} r={25} fill={colors.muted} />
            <text
              x={-CH.width / 2 + 50}
              y={10}
              textAnchor="middle"
              fontSize={30}
              fontWeight={600}
              fill="white"
            >
              {IDS[i]}
            </text>
            {lines.map((line, row) => (
              <text
                key={line}
                x={-CH.width / 2 + 96}
                y={10 + (row - (lines.length - 1) / 2) * 44}
                fontSize={29}
                fill={colors.ink}
              >
                {line}
              </text>
            ))}
          </g>
          {data.answer === i ? (
            <Appear x={CH.width / 2 - 14} y={-CH.height / 2 + 6} amount={answerAmount}>
              <circle r={28} fill="white" />
              <circle r={22} fill="none" stroke={GREEN} strokeWidth={6} />
            </Appear>
          ) : (
            <Appear x={CH.width / 2 - 14} y={-CH.height / 2 + 6} amount={rejects[i]}>
              <circle r={28} fill="white" />
              <path
                d="M -14 -14 L 14 14 M 14 -14 L -14 14"
                fill="none"
                stroke={RED}
                strokeWidth={6}
                strokeLinecap="round"
              />
            </Appear>
          )}
        </Appear>
      ))}
    </g>
  );
}

/** 問題の左半分。上に場面の吹き出し、下に追加の要素 (コードやシート)。 */
export function QuizLeft({
  data,
  bubble = 1,
  extra = 1,
  children,
  ring = 0,
  ringBox,
}: {
  data: QuizData;
  bubble?: number;
  extra?: number;
  children: ReactNode;
  ring?: number;
  ringBox?: { x: number; y: number; width: number; height: number };
}) {
  const height = lineBox(data.scene.length, 32);
  return (
    <g>
      <Appear x={120} y={0} amount={bubble}>
        <text y={200} fontSize={26} fill={colors.ink}>
          {data.sceneLabel}
        </text>
        <g transform={`translate(430 ${236 + height / 2})`}>
          <Bubble width={860} lines={data.scene} />
        </g>
      </Appear>
      <Appear x={120} y={0} amount={extra}>
        <text y={236 + height + 60} fontSize={26} fill={colors.ink}>
          {data.extraLabel}
        </text>
        {children}
        {ringBox ? (
          <rect
            {...ringBox}
            rx={12}
            fill="none"
            stroke={colors.accent}
            strokeWidth={5}
            opacity={ring}
          />
        ) : null}
      </Appear>
    </g>
  );
}
/** 追加の要素の上端 y。 */
export const extraTop = (data: QuizData) => 236 + lineBox(data.scene.length, 32) + 84;

export { CodePane };

export type QuizExtra =
  | { kind: "code"; lines: readonly string[]; ringLine?: number }
  | { kind: "sheet"; title: string; rows: readonly string[]; ringRow?: number };

/** 問題と答えの場面。左に場面と追加の要素、右に選択肢。 */
export function QuizBoard({
  data,
  extra,
  time,
  bubble = 1,
  extraAmount = 1,
  choiceAmounts = [1, 1, 1],
  answerAmount = 0,
  rejects = [0, 0, 0],
  ringAt,
  ring = 0,
}: {
  data: QuizData;
  extra: QuizExtra;
  time: number;
  bubble?: number;
  extraAmount?: number;
  choiceAmounts?: readonly number[];
  answerAmount?: number;
  rejects?: readonly number[];
  ringAt?: number;
  ring?: number;
}) {
  const top = extraTop(data);
  return (
    <g>
      <QuizLeft data={data} bubble={bubble} extra={extraAmount}>
        {extra.kind === "code" ? (
          <CodePane
            lines={extra.lines}
            x={0}
            y={top - 24}
            width={860}
            fontSize={28}
            time={time}
            lit={
              ringAt !== undefined && extra.ringLine !== undefined
                ? [{ at: ringAt, lines: [extra.ringLine] }]
                : undefined
            }
          />
        ) : (
          <g transform={`translate(430 ${top + sheetHeight(extra.rows.length) / 2 - 24})`}>
            <Sheet
              width={860}
              title={extra.title}
              rows={extra.rows.map((text, i) => ({
                text,
                color: colors.accent,
                amount: extra.ringRow === i ? ring : 0,
              }))}
            />
          </g>
        )}
      </QuizLeft>
      <Choices data={data} amounts={choiceAmounts} answerAmount={answerAmount} rejects={rejects} />
    </g>
  );
}
