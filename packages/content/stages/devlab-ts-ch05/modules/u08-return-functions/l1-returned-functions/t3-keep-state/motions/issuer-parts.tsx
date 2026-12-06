// 場面 3〜5 の共通部品。文と動きの対応は各場面の先頭を参照。
// 文末の主な矩形 [x, y, 幅, 高さ]
// コード [24,257,976,446]、枠 [1044,188,832,330]、nextSeat [1080,290,270,172]、
// 内側の関数 [1530,316,310,120]、issue [1575,552,220,80]、結果 [1080,546,350,254]。
// 選択肢 A [1044,822,260,92]、B [1330,822,260,92]、C [1616,822,260,92]。

import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import {
  type CodeLit,
  CodePane,
  type CodeSwap,
  type CodeUnderline,
} from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
const grey = "#DDDDE2";
const ink = "#0E0E10";
const white = "#FFFFFF";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export function useMotionTime(beats: MotionProps["beats"], seconds: readonly number[]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const at = beatClock(beats, seconds);
  const progress = (beat: number, from = 0, to = 0.35) =>
    interpolate(time, [at(beat, from), at(beat, to)], [0, 1], clamp);
  return { time, progress };
}

const definition = [
  "function makeSeatIssuer(): () => number {",
  "  let nextSeat = 10;",
  "  return () => {",
  "    nextSeat += 1;",
  "    return nextSeat;",
  "  };",
  "}",
  "const issue = makeSeatIssuer();",
];
const call = "issue();";

export function IssuerCode({
  time,
  callsShown = 2,
  lit,
  underlines,
  swaps,
}: {
  time: number;
  callsShown?: 0 | 1 | 2;
  lit: readonly CodeLit[];
  underlines?: readonly CodeUnderline[];
  swaps?: readonly Omit<CodeSwap, "to">[];
}) {
  // 場面では 1 始まりの行番号を書き、CodePane に渡すときだけ 0 始まりにする。
  return (
    <CodePane
      x={24}
      y={257}
      width={976}
      fontSize={26}
      lines={[...definition, callsShown >= 1 ? call : "", callsShown === 2 ? call : ""]}
      time={time}
      lit={lit.map(({ at, lines }) => ({ at, lines: lines.map((line) => line - 1) }))}
      underlines={underlines?.map((underline) => ({ ...underline, line: underline.line - 1 }))}
      swaps={swaps?.map(({ line, at }) => ({ line: line - 1, at, to: call }))}
    />
  );
}

export function IssuerCanvas({ children }: { children: ReactNode }) {
  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {children}
    </svg>
  );
}

function CodeText({
  x,
  y,
  fill = ink,
  fontSize = 36,
  children,
}: {
  x: number;
  y: number;
  fill?: string;
  fontSize?: number;
  children: ReactNode;
}) {
  return (
    <text
      x={x}
      y={y}
      fill={fill}
      fontFamily="JetBrains Mono"
      fontSize={fontSize}
      fontWeight={700}
      textAnchor="middle"
      dominantBaseline="central"
      style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
    >
      {children}
    </text>
  );
}

const seatLink = "M1530 376 H1360 M1374 366 L1360 376 L1374 386";

function ResultToken({ value, y, progress }: { value: 11 | 12; y: number; progress: number }) {
  return (
    <g opacity={progress} transform={`translate(0 ${12 * (1 - progress)})`}>
      <rect x={1191} y={y - 36} width={128} height={72} rx={16} fill={blue} />
      <CodeText x={1255} y={y} fill={white} fontSize={48}>
        {value}
      </CodeText>
    </g>
  );
}

export function IssuerDiagram({
  seat,
  change = 0,
  boxReveal = 1,
  functionReveal = 1,
  linkDraw = 1,
  issueReveal = 1,
  linkFocus = 0,
  issueFocus = 0,
  firstResult = 1,
  secondResult = 0,
}: {
  seat: 10 | 11;
  change?: number;
  boxReveal?: number;
  functionReveal?: number;
  linkDraw?: number;
  issueReveal?: number;
  linkFocus?: number;
  issueFocus?: number;
  firstResult?: number;
  secondResult?: number;
}) {
  return (
    <>
      <g opacity={boxReveal * (1 - 0.75 * issueReveal)}>
        <rect
          x={1044}
          y={188}
          width={832}
          height={330}
          rx={24}
          fill="none"
          stroke={ink}
          strokeWidth={4}
          strokeDasharray="12 12"
        />
        <text x={1080} y={247} fontSize={32}>
          <tspan fontFamily="JetBrains Mono" fontWeight={700}>
            makeSeatIssuer
          </tspan>
          {" の中"}
        </text>
      </g>

      <g opacity={boxReveal}>
        <rect x={1080} y={290} width={270} height={172} rx={22} fill={blue} />
        <CodeText x={1215} y={327} fill={white}>
          nextSeat
        </CodeText>
        <rect x={1100} y={360} width={230} height={82} rx={15} fill={white} />
        <g opacity={Math.max(0, 1 - change * 2)}>
          <CodeText x={1215} y={401} fontSize={64}>
            {seat}
          </CodeText>
        </g>
        <g opacity={Math.max(0, change * 2 - 1)}>
          <CodeText x={1215} y={401} fontSize={64}>
            {seat + 1}
          </CodeText>
        </g>
      </g>

      <g opacity={linkDraw} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={seatLink} stroke={pink} strokeWidth={14} opacity={linkFocus} />
        <path d={seatLink} stroke={blue} strokeWidth={5} />
      </g>
      <g opacity={functionReveal}>
        <rect x={1530} y={316} width={310} height={120} rx={22} fill={violet} />
        <CodeText x={1685} y={376} fill={white}>
          {"() => { … }"}
        </CodeText>
      </g>

      <g opacity={issueReveal}>
        <path
          d="M1685 552 V446 M1675 460 L1685 446 L1695 460"
          fill="none"
          stroke={violet}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x={1567}
          y={544}
          width={236}
          height={96}
          rx={24}
          fill="none"
          stroke={pink}
          strokeWidth={5}
          opacity={issueFocus}
        />
        <rect
          x={1575}
          y={552}
          width={220}
          height={80}
          rx={18}
          fill={white}
          stroke={violet}
          strokeWidth={4}
        />
        <CodeText x={1685} y={592} fill={violet}>
          issue
        </CodeText>
      </g>

      <g opacity={Math.min(1, firstResult * 4)}>
        <rect
          x={1080}
          y={546}
          width={350}
          height={254}
          rx={22}
          fill={white}
          stroke={grey}
          strokeWidth={4}
        />
        <text x={1255} y={586} fontSize={32} textAnchor="middle" dominantBaseline="central">
          <tspan fontFamily="JetBrains Mono" fontWeight={700}>
            issue()
          </tspan>
          {" の結果"}
        </text>
      </g>
      <ResultToken value={11} y={653} progress={firstResult} />
      <ResultToken value={12} y={747} progress={secondResult} />
    </>
  );
}

const choices = [
  { letter: "A", value: 10, x: 1044 },
  { letter: "B", value: 11, x: 1330 },
  { letter: "C", value: 12, x: 1616 },
] as const;

export function IssuerChoices({
  reveal = 1,
  markA = 0,
  markB = 0,
  markC = 0,
}: {
  reveal?: number;
  markA?: number;
  markB?: number;
  markC?: number;
}) {
  const marks = { A: markA, B: markB, C: markC };
  return (
    <g opacity={reveal}>
      {choices.map(({ letter, value, x }) => (
        <g key={letter} transform={`translate(${x} 822)`}>
          <rect width={260} height={92} rx={20} fill={white} stroke={grey} strokeWidth={4} />
          <CodeText x={50} y={46} fill={violet}>
            {letter}
          </CodeText>
          <CodeText x={130} y={46} fontSize={52}>
            {value}
          </CodeText>
          <path
            d={letter === "C" ? "M193 46 L204 57 L226 34" : "M197 34 L221 58 M221 34 L197 58"}
            opacity={marks[letter]}
            fill="none"
            stroke={letter === "C" ? "#15803D" : "#B91C1C"}
            strokeWidth={7}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </g>
  );
}
