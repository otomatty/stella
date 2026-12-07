// 場面 2・5 の共通部品。文と動きの対応は各場面の先頭を参照。
// 文末の主な矩形 [x, y, 幅, 高さ]
// コード [24,257,976,416]、枠 [1044,188,832,360]、pending の箱 [1080,290,270,172]、
// markReturned [1520,250,320,90]、pendingCount [1520,410,320,90]、まとめの囲み [1500,226,360,298]、
// desk の札 [1565,620,240,96]、表示 [1080,620,350,260]。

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

export const definitionLines = [
  "function openReturns(): ReturnDesk {",
  "  let pending = 4;",
  "  return {",
  "    markReturned: () => { pending -= 1; },",
  "    pendingCount: () => pending,",
  "  };",
  "}",
  "const desk = openReturns();",
];

export const callLines = [
  "const desk = openReturns();",
  "console.log(desk.pendingCount());",
  "desk.markReturned();",
  "console.log(desk.pendingCount());",
];

export function ReturnsCode({
  time,
  lines,
  lit,
  underlines,
  swaps,
}: {
  time: number;
  lines: readonly string[];
  lit: readonly CodeLit[];
  underlines?: readonly CodeUnderline[];
  swaps?: readonly CodeSwap[];
}) {
  // 場面では 1 始まりの行番号を書き、CodePane に渡すときだけ 0 始まりにする。
  return (
    <CodePane
      x={24}
      y={257}
      width={976}
      lines={[...lines]}
      time={time}
      lit={lit.map(({ at, lines: ls }) => ({ at, lines: ls.map((line) => line - 1) }))}
      underlines={underlines?.map((underline) => ({ ...underline, line: underline.line - 1 }))}
      swaps={swaps?.map((swap) => ({ ...swap, line: swap.line - 1 }))}
    />
  );
}

export function ReturnsCanvas({ children }: { children: ReactNode }) {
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
  fontSize = 32,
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

const markLink = "M1520 295 H1435 V335 H1360 M1374 325 L1360 335 L1374 345";
const countLink = "M1520 455 H1435 V417 H1360 M1374 407 L1360 417 L1374 427";

function Link({ d, reveal, focus }: { d: string; reveal: number; focus: number }) {
  return (
    <g opacity={reveal} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={pink} strokeWidth={14} opacity={focus} />
      <path d={d} stroke={blue} strokeWidth={5} />
    </g>
  );
}

function Func({
  y,
  name,
  reveal,
  focus,
}: {
  y: number;
  name: string;
  reveal: number;
  focus: number;
}) {
  return (
    <g opacity={reveal}>
      <rect
        x={1512}
        y={y - 8}
        width={336}
        height={106}
        rx={26}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={focus}
      />
      <rect x={1520} y={y} width={320} height={90} rx={22} fill={violet} />
      <CodeText x={1680} y={y + 45} fill={white} fontSize={30}>
        {name}
      </CodeText>
    </g>
  );
}

function Token({ value, y, progress }: { value: 3 | 4; y: number; progress: number }) {
  return (
    <g opacity={progress} transform={`translate(0 ${12 * (1 - progress)})`}>
      <rect x={1191} y={y - 36} width={128} height={72} rx={16} fill={blue} />
      <CodeText x={1255} y={y} fill={white} fontSize={48}>
        {value}
      </CodeText>
    </g>
  );
}

export function ReturnsDiagram({
  change = 0,
  frameReveal = 1,
  boxReveal = 1,
  markReveal = 1,
  countReveal = 1,
  groupReveal = 1,
  deskReveal = 1,
  markFocus = 0,
  countFocus = 0,
  markLinkFocus = 0,
  countLinkFocus = 0,
  boxFocus = 0,
  display = false,
  firstShown = 0,
  secondShown = 0,
}: {
  change?: number;
  frameReveal?: number;
  boxReveal?: number;
  markReveal?: number;
  countReveal?: number;
  groupReveal?: number;
  deskReveal?: number;
  markFocus?: number;
  countFocus?: number;
  markLinkFocus?: number;
  countLinkFocus?: number;
  boxFocus?: number;
  display?: boolean;
  firstShown?: number;
  secondShown?: number;
}) {
  return (
    <>
      <g opacity={frameReveal}>
        <rect
          x={1044}
          y={188}
          width={832}
          height={360}
          rx={24}
          fill="none"
          stroke={ink}
          strokeWidth={4}
          strokeDasharray="12 12"
        />
        <text x={1080} y={247} fontSize={32}>
          <tspan fontFamily="JetBrains Mono" fontWeight={700}>
            openReturns
          </tspan>
          {" の中"}
        </text>
      </g>

      <g opacity={boxReveal}>
        <rect
          x={1072}
          y={282}
          width={286}
          height={188}
          rx={28}
          fill="none"
          stroke={pink}
          strokeWidth={5}
          opacity={boxFocus}
        />
        <rect x={1080} y={290} width={270} height={172} rx={22} fill={blue} />
        <CodeText x={1215} y={327} fill={white}>
          pending
        </CodeText>
        <rect x={1100} y={360} width={230} height={82} rx={15} fill={white} />
        <g opacity={Math.max(0, 1 - change * 2)}>
          <CodeText x={1215} y={401} fontSize={64}>
            4
          </CodeText>
        </g>
        <g opacity={Math.max(0, change * 2 - 1)}>
          <CodeText x={1215} y={401} fontSize={64}>
            3
          </CodeText>
        </g>
      </g>

      <Link d={markLink} reveal={markReveal} focus={markLinkFocus} />
      <Link d={countLink} reveal={countReveal} focus={countLinkFocus} />
      <Func y={250} name="markReturned" reveal={markReveal} focus={markFocus} />
      <Func y={410} name="pendingCount" reveal={countReveal} focus={countFocus} />

      <rect
        x={1500}
        y={226}
        width={360}
        height={298}
        rx={30}
        fill="none"
        stroke={violet}
        strokeWidth={4}
        strokeDasharray="10 10"
        opacity={groupReveal}
      />

      <g opacity={deskReveal}>
        <path
          d="M1685 616 V532 M1675 546 L1685 532 L1695 546"
          fill="none"
          stroke={grey}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x={1565}
          y={620}
          width={240}
          height={96}
          rx={24}
          fill={white}
          stroke={grey}
          strokeWidth={5}
        />
        <CodeText x={1685} y={668}>
          desk
        </CodeText>
      </g>

      {display ? (
        <>
          <rect
            x={1080}
            y={620}
            width={350}
            height={260}
            rx={22}
            fill={white}
            stroke={grey}
            strokeWidth={4}
          />
          <text x={1255} y={660} fontSize={32} textAnchor="middle" dominantBaseline="central">
            表示
          </text>
          <Token value={4} y={738} progress={firstShown} />
          <Token value={3} y={824} progress={secondShown} />
        </>
      ) : null}
    </>
  );
}
