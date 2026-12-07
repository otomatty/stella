// 場面 3・6 の共通部品 (右の図: makeSeatIssuer の中の枠を上下に 2 つ)。文と動きの対応は各場面の先頭を参照。
// 文末の主な矩形 [x, y, 幅, 高さ]
// コード (9 行・26px) [24,257,976,407]、(5 行・30px) [24,330,976,281]。
// 上の枠 [1040,100,660,280]、下の枠 [1040,410,660,280]。枠の中は上端から
// nextSeat の箱 [+24,+68,250,184]、内側の関数 [+360,+100,270,120]。
// 名前の札は枠の外 [1730,+124,150,72]。表示の欄 [1040,770,260,160] を 290 ずつずらして 3 つ。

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

export const fullCode = [
  "function makeSeatIssuer(): () => number {",
  "  let nextSeat = 10;",
  "  return () => {",
  "    nextSeat += 1;",
  "    return nextSeat;",
  "  };",
  "}",
];
export const eastLine = "const east = makeSeatIssuer();";
export const westLine = "const west = makeSeatIssuer();";

type Swap = Omit<CodeSwap, "to">;

/** 場面 3 のコード。8・9 行目は書く文で書き入れる。行番号は 1 始まり。 */
export function CreateCode({
  time,
  lit,
  underlines,
  swaps,
}: {
  time: number;
  lit: readonly CodeLit[];
  underlines?: readonly CodeUnderline[];
  swaps: readonly Swap[];
}) {
  return (
    <CodePane
      x={24}
      y={257}
      width={976}
      fontSize={26}
      lines={[...fullCode, "", ""]}
      time={time}
      lit={lit.map(({ at, lines }) => ({ at, lines: lines.map((line) => line - 1) }))}
      underlines={underlines?.map((underline) => ({ ...underline, line: underline.line - 1 }))}
      swaps={swaps.map(({ line, at }) => ({
        line: line - 1,
        at,
        to: line === 8 ? eastLine : westLine,
      }))}
    />
  );
}

export function IssuersCanvas({ children }: { children: ReactNode }) {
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

export function CodeText({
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

const frameTops = [100, 410] as const;
const frameX = 1040;

export type IssuerState = {
  /** 枠と見出し、名前の札 */
  frame?: number;
  tag?: number;
  /** nextSeat の箱、内側の関数、つながりの線 */
  box?: number;
  fn?: number;
  link?: number;
  /** 箱の値: from から to へ change (0〜1) で替わる */
  from?: number;
  to?: number;
  change?: number;
  /** ピンクの枠 */
  focus?: number;
};

const arrow = (x1: number, x2: number, y: number) => {
  const dir = x2 < x1 ? 1 : -1;
  return `M${x1} ${y} H${x2} M${x2 + 14 * dir} ${y - 10} L${x2} ${y} L${x2 + 14 * dir} ${y + 10}`;
};

function IssuerFrame({
  index,
  name,
  state,
}: {
  index: 0 | 1;
  name: "east" | "west";
  state: IssuerState;
}) {
  const { frame = 0, tag = 0, box = 0, fn = 0, link = 0, from = 10, to = 10 } = state;
  const { change = 0, focus = 0 } = state;
  const top = frameTops[index];
  const mid = top + 160;
  return (
    <g>
      <g opacity={frame}>
        <rect
          x={frameX}
          y={top}
          width={660}
          height={280}
          rx={24}
          fill="none"
          stroke={ink}
          strokeWidth={4}
          strokeDasharray="12 12"
        />
        <text x={frameX + 28} y={top + 42} fontSize={28} dominantBaseline="central">
          {index === 0 ? "1 回目の " : "2 回目の "}
          <tspan fontFamily="JetBrains Mono" fontWeight={700}>
            makeSeatIssuer
          </tspan>
          {" の中"}
        </text>
      </g>

      <g opacity={box}>
        <rect x={frameX + 24} y={top + 68} width={250} height={184} rx={22} fill={blue} />
        <CodeText x={frameX + 149} y={top + 104} fill={white}>
          nextSeat
        </CodeText>
        <rect x={frameX + 44} y={top + 134} width={210} height={100} rx={15} fill={white} />
        <g opacity={Math.max(0, 1 - change * 2)}>
          <CodeText x={frameX + 149} y={top + 186} fontSize={64}>
            {from}
          </CodeText>
        </g>
        <g opacity={Math.max(0, change * 2 - 1)}>
          <CodeText x={frameX + 149} y={top + 186} fontSize={64}>
            {to}
          </CodeText>
        </g>
      </g>

      <g opacity={fn}>
        <rect x={frameX + 360} y={top + 100} width={270} height={120} rx={22} fill={violet} />
        <CodeText x={frameX + 495} y={mid} fill={white}>
          {"() => { … }"}
        </CodeText>
      </g>

      <g opacity={link} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={arrow(frameX + 360, frameX + 274, mid)} stroke={blue} strokeWidth={5} />
        <path d={arrow(1730, frameX + 630, mid)} stroke={violet} strokeWidth={5} />
      </g>

      <g opacity={tag} transform={`translate(${24 * (1 - tag)} 0)`}>
        <rect
          x={1730}
          y={mid - 36}
          width={150}
          height={72}
          rx={18}
          fill={white}
          stroke={violet}
          strokeWidth={4}
        />
        <CodeText x={1805} y={mid} fill={violet}>
          {name}
        </CodeText>
      </g>

      <rect
        x={frameX + 16}
        y={top + 60}
        width={266}
        height={200}
        rx={28}
        fill="none"
        stroke={pink}
        strokeWidth={6}
        opacity={focus}
      />
    </g>
  );
}

export function IssuersDiagram({ east, west }: { east: IssuerState; west: IssuerState }) {
  return (
    <>
      <IssuerFrame index={0} name="east" state={east} />
      <IssuerFrame index={1} name="west" state={west} />
    </>
  );
}

const cells = [
  { call: "east()", x: 1040 },
  { call: "east()", x: 1330 },
  { call: "west()", x: 1620 },
] as const;
const cellTop = 770;

/** 表示の欄。values の各値は 0〜1 の出現量 (値は呼び出しごとに固定)。 */
export function DisplayRow({
  values,
  reveal,
}: {
  values: readonly [11, 12, 11];
  reveal: readonly [number, number, number];
}) {
  return (
    <g>
      <text x={1040} y={745} fontSize={28} fontWeight={700} dominantBaseline="central">
        表示
      </text>
      {cells.map(({ call, x }, i) => (
        <g key={`${call}-${x}`}>
          <rect
            x={x}
            y={cellTop}
            width={260}
            height={160}
            rx={22}
            fill={white}
            stroke={grey}
            strokeWidth={4}
          />
          <CodeText x={x + 130} y={cellTop + 36} fontSize={32}>
            {call}
          </CodeText>
          <g opacity={reveal[i]} transform={`translate(0 ${12 * (1 - reveal[i])})`}>
            <rect x={x + 66} y={cellTop + 72} width={128} height={72} rx={16} fill={blue} />
            <CodeText x={x + 130} y={cellTop + 108} fill={white} fontSize={48}>
              {values[i]}
            </CodeText>
          </g>
        </g>
      ))}
    </g>
  );
}
