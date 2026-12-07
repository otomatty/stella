// 場面 2・5・6 の共通部品。文と動きの対応は各場面の先頭を参照。
// 文末の主な矩形 [x, y, 幅, 高さ]
// コード [24,257,976,326〜326+90]、枠 [1044,188,832,330]、wing の箱 [1080,290,270,172]、
// 内側の関数 [1440,290,400,172]、shelfNo の欄 [1480,365,320,70]、west の札 [1520,590,240,88]、
// まとめの囲み [1064,270,792,206]、表示 [1080,620,350,260]。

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

export const stampLines = [
  "function makeShelfStamp(",
  "  wing: string,",
  "): (shelfNo: number) => string {",
  // biome-ignore lint/suspicious/noTemplateCurlyInString: 表示するコードの文字列
  "  return (shelfNo) => `${wing}-${shelfNo}`;",
  "}",
  'const west = makeShelfStamp("西");',
];
export const printThree = "console.log(west(3));";
export const printEight = "console.log(west(8));";

export function StampCode({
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

export function StampCanvas({ children }: { children: ReactNode }) {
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

const wingLink = "M1440 376 H1360 M1374 366 L1360 376 L1374 386";
const westLink = "M1640 590 V472 M1630 486 L1640 472 L1650 486";

function Token({ value, y, progress }: { value: string; y: number; progress: number }) {
  return (
    <g opacity={progress} transform={`translate(0 ${12 * (1 - progress)})`}>
      <rect x={1155} y={y - 36} width={200} height={72} rx={16} fill={grey} />
      <CodeText x={1255} y={y} fontSize={44}>
        {value}
      </CodeText>
    </g>
  );
}

export function StampDiagram({
  frameReveal = 1,
  boxReveal = 1,
  functionReveal = 1,
  linkDraw = 1,
  linkFocus = 0,
  tagReveal = 1,
  tagFocus = 0,
  fieldFocus = 0,
  fieldThree = 0,
  fieldEight = 0,
  boxFocus = 0,
  groupReveal = 0,
  display = false,
  firstShown = 0,
  secondShown = 0,
}: {
  frameReveal?: number;
  boxReveal?: number;
  functionReveal?: number;
  linkDraw?: number;
  linkFocus?: number;
  tagReveal?: number;
  tagFocus?: number;
  fieldFocus?: number;
  fieldThree?: number;
  fieldEight?: number;
  boxFocus?: number;
  groupReveal?: number;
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
          height={330}
          rx={24}
          fill="none"
          stroke={ink}
          strokeWidth={4}
          strokeDasharray="12 12"
        />
        <text x={1080} y={247} fontSize={32}>
          <tspan fontFamily="JetBrains Mono" fontWeight={700}>
            makeShelfStamp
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
          wing
        </CodeText>
        <rect x={1100} y={360} width={230} height={82} rx={15} fill={white} />
        <CodeText x={1215} y={401} fontSize={52}>
          {'"西"'}
        </CodeText>
      </g>

      <g opacity={linkDraw} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={wingLink} stroke={pink} strokeWidth={14} opacity={linkFocus} />
        <path d={wingLink} stroke={blue} strokeWidth={5} />
      </g>

      <g opacity={functionReveal}>
        <rect
          x={1432}
          y={282}
          width={416}
          height={188}
          rx={28}
          fill="none"
          stroke={pink}
          strokeWidth={5}
          opacity={tagFocus}
        />
        <rect x={1440} y={290} width={400} height={172} rx={22} fill={violet} />
        <CodeText x={1640} y={327} fill={white} fontSize={30}>
          {"(shelfNo) => …"}
        </CodeText>
        <rect
          x={1472}
          y={357}
          width={336}
          height={86}
          rx={18}
          fill="none"
          stroke={pink}
          strokeWidth={5}
          opacity={fieldFocus}
        />
        <rect x={1480} y={365} width={320} height={70} rx={14} fill={white} />
        <g opacity={Math.max(0, 1 - fieldEight * 2) * fieldThree}>
          <CodeText x={1640} y={400} fontSize={52}>
            3
          </CodeText>
        </g>
        <g opacity={Math.max(0, fieldEight * 2 - 1)}>
          <CodeText x={1640} y={400} fontSize={52}>
            8
          </CodeText>
        </g>
      </g>

      <g opacity={tagReveal}>
        <path
          d={westLink}
          fill="none"
          stroke={violet}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x={1512}
          y={582}
          width={256}
          height={104}
          rx={28}
          fill="none"
          stroke={pink}
          strokeWidth={5}
          opacity={tagFocus}
        />
        <rect
          x={1520}
          y={590}
          width={240}
          height={88}
          rx={22}
          fill={white}
          stroke={violet}
          strokeWidth={4}
        />
        <CodeText x={1640} y={634} fill={violet}>
          west
        </CodeText>
      </g>

      <rect
        x={1064}
        y={270}
        width={792}
        height={206}
        rx={30}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={groupReveal}
      />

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
          <Token value="西-3" y={738} progress={firstShown} />
          <Token value="西-8" y={824} progress={secondShown} />
        </>
      ) : null}
    </>
  );
}
