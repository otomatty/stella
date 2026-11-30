import type { ReactNode } from "react";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import { Label } from "./history";
import { colors, type Message } from "./objects";
import { Appear } from "./shared";

// 共通の窓は x=100..1200、y=270..870。7行でも最終ベースラインは814。
export const CODE = { x: 144, y: 370, font: 26, line: 74 };
// 暗いエディター内だけに使う。白地のカード・選択肢の色は objects のまま。
const codeColors = { user: "#8DB4FF", assistant: "#C9A7F5" };
export const rowY = (row: number) => CODE.y + row * CODE.line;
export const codeLine = (message: Message) =>
  `  { role: "${message.role}", content: "${message.lines.join("")}" },`;
// JetBrains Mono は半角0.6em、日本語のフォールバックは1em。
const widthOf = (text: string) =>
  Array.from(text).reduce((width, c) => width + (/[\x20-\x7e]/u.test(c) ? 0.6 : 1), 0) * CODE.font;

export function CodeWindow({ children, title }: { children: ReactNode; title?: string }) {
  return (
    <g>
      {title ? (
        <text x={100} y={235} fontSize={28} fontWeight={600} fill={colors.assistant}>
          {title}
        </text>
      ) : null}
      <rect x={100} y={270} width={1100} height={600} rx={22} fill={colors.assistant} />
      <rect x={112} y={310} width={1076} height={548} rx={12} fill={colors.ink} />
      <circle cx={128} cy={290} r={5} fill="white" />
      <circle cx={148} cy={290} r={5} fill="white" />
      <circle cx={168} cy={290} r={5} fill="white" />
      {children}
    </g>
  );
}

export function CodeText({
  y,
  children,
  opacity = 1,
  color = "white",
}: {
  y: number;
  children: string;
  opacity?: number;
  color?: string;
}) {
  return (
    <text
      x={CODE.x}
      y={y}
      fontFamily='"JetBrains Mono", "Noto Sans JP", monospace'
      fontSize={CODE.font}
      fill={color}
      opacity={opacity}
      xmlSpace="preserve"
    >
      {children}
    </text>
  );
}

export function MessageLine({
  message,
  y,
  amount = 1,
  opacity = 1,
  roleMark = 0,
  contentMark = 0,
  inserted = false,
}: {
  message: Message;
  y: number;
  amount?: number;
  opacity?: number;
  roleMark?: number;
  contentMark?: number;
  inserted?: boolean;
}) {
  const prefix = `  { role: "${message.role}", content: `;
  return (
    <Appear x={CODE.x} y={y} amount={amount} opacity={opacity}>
      <g transform={`translate(${-CODE.x} ${-y})`}>
        <CodeText y={y} color={inserted ? codeColors[message.role] : "white"}>
          {codeLine(message)}
        </CodeText>
        <rect
          x={CODE.x + widthOf("  { ")}
          y={y + 8}
          width={widthOf(`role: "${message.role}"`)}
          height={4}
          rx={2}
          fill={codeColors[message.role]}
          opacity={roleMark}
        />
        <rect
          x={CODE.x + widthOf(prefix)}
          y={y + 8}
          width={widthOf(`"${message.lines.join("")}"`)}
          height={4}
          rx={2}
          fill={colors.accent}
          opacity={contentMark}
        />
      </g>
    </Appear>
  );
}

export const choices = [
  { id: "A", lines: ["新しい発言を、", "最後に置いていない"] },
  { id: "B", lines: ["Claude の応答を、", "履歴に足していない"] },
  { id: "C", lines: ["履歴を、毎回まとめて", "送っている"] },
] as const;
export const choiceY = (index: number) => 380 + index * 180;

export function Choices({
  amounts = [1, 1, 1],
  answer = 0,
  rejectA = 0,
  correctC = 0,
}: {
  amounts?: readonly number[];
  answer?: number;
  rejectA?: number;
  correctC?: number;
}) {
  return (
    <g>
      {choices.map((choice, i) => (
        <Appear key={choice.id} x={1550} y={choiceY(i)} amount={amounts[i]}>
          <g opacity={i === 1 ? 1 : 1 - answer * 0.45}>
            <rect x={-280} y={-65} width={560} height={130} rx={18} fill={colors.gray} />
            <circle cx={-232} r={25} fill={colors.assistant} />
            <text x={-232} y={10} textAnchor="middle" fontSize={30} fontWeight={600} fill="white">
              {choice.id}
            </text>
            {choice.lines.map((line, row) => (
              <text key={line} x={-188} y={-7 + row * 42} fontSize={30} fill={colors.ink}>
                {line}
              </text>
            ))}
          </g>
          {i === 1 ? (
            <Appear x={244} y={0} amount={answer}>
              <circle r={20} fill="none" stroke={GREEN} strokeWidth={5} />
            </Appear>
          ) : null}
          {i === 0 ? (
            <Appear x={244} y={0} amount={rejectA}>
              <path
                d="M -16 -16 L 16 16 M 16 -16 L -16 16"
                fill="none"
                stroke={RED}
                strokeWidth={5}
                strokeLinecap="round"
              />
            </Appear>
          ) : null}
          {i === 2 ? (
            <Appear x={160} y={100} amount={correctC}>
              <Label text="正しい送り方" width={200} />
            </Appear>
          ) : null}
        </Appear>
      ))}
    </g>
  );
}
