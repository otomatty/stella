import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const violet = "#8330C7";
const pink = "#E62F9A";
const grey = "#DDDDE2";
const ink = "#0E0E10";
const white = "#FFFFFF";
const green = "#15803D";
const red = "#B91C1C";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export function useBeatProgress(beats: MotionProps["beats"]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elapsed = beatElapsed(beats, frame, fps);
  return (index: number, from = 0, to = 0.35) => {
    const beat = beats[index];
    const pace = beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 1.4) : 1;
    return interpolate(elapsed(index), [from * pace, to * pace], [0, 1], clamp);
  };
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

function Reveal({
  x,
  y,
  progress,
  children,
}: {
  x: number;
  y: number;
  progress: number;
  children: ReactNode;
}) {
  const scale = 0.94 + 0.06 * progress;
  return (
    <g opacity={progress} transform={`translate(${x} ${y}) scale(${scale}) translate(${-x} ${-y})`}>
      {children}
    </g>
  );
}

function CodeText({
  x,
  y,
  fill = ink,
  fontSize = 48,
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

function FocusFrame({
  x,
  y,
  width,
  height,
  opacity,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  opacity: number;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx={18}
      fill="none"
      stroke={pink}
      strokeWidth={5}
      opacity={opacity}
    />
  );
}

function Arrow({
  x,
  y,
  angle,
  length,
  progress,
  color,
}: {
  x: number;
  y: number;
  angle: number;
  length: number;
  progress: number;
  color: string;
}) {
  const tip = length * progress;
  return (
    <g
      opacity={progress}
      transform={`translate(${x} ${y}) rotate(${angle})`}
      fill="none"
      stroke={color}
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={`M0 0 H${tip} M${tip - 14} -10 L${tip} 0 L${tip - 14} 10`} />
    </g>
  );
}

type Seat = 10 | 11 | 12;
type Result = 11 | 12;

function ResultToken({ value, progress }: { value: Result; progress: number }) {
  // 箱の下から空いている横の帯を通り、結果の列に着いてから所定の段へ入ります。
  const x = interpolate(progress, [0, 0.82], [462, 1616], clamp);
  const goalY = value === 11 ? 403 : 541;
  const y = interpolate(progress, [0.82, 1], [541, goalY], clamp);
  return (
    <Reveal x={x} y={y} progress={Math.min(1, progress / 0.14)}>
      <rect x={x - 72} y={y - 38} width={144} height={76} rx={16} fill={blue} />
      <CodeText x={x} y={y} fill={white} fontSize={52}>
        {value}
      </CodeText>
    </Reveal>
  );
}

export function IssuerDiagram({
  seat,
  incomingSeat,
  outgoingOpacity = 1,
  incomingReveal = 0,
  scopeOpacity = 0.25,
  boxReveal = 1,
  functionReveal = 1,
  linkDraw = 1,
  issueReveal = 1,
  issueLinkDraw = 1,
  linkFocus = 0,
  functionFocus = 0,
  resultsReveal = 1,
  firstResult = 1,
  firstResultFocus = 0,
  secondResult = 0,
}: {
  seat: Seat;
  incomingSeat?: Seat;
  outgoingOpacity?: number;
  incomingReveal?: number;
  scopeOpacity?: number;
  boxReveal?: number;
  functionReveal?: number;
  linkDraw?: number;
  issueReveal?: number;
  issueLinkDraw?: number;
  linkFocus?: number;
  functionFocus?: number;
  resultsReveal?: number;
  firstResult?: number;
  firstResultFocus?: number;
  secondResult?: number;
}) {
  return (
    <>
      <Reveal x={766} y={358} progress={boxReveal}>
        <g opacity={scopeOpacity}>
          <rect
            x={206}
            y={142}
            width={1120}
            height={432}
            rx={28}
            fill="none"
            stroke={ink}
            strokeWidth={4}
            strokeDasharray="12 12"
          />
          <text x={258} y={216} fontSize={44}>
            <tspan fontFamily="JetBrains Mono" fontSize={48} fontWeight={700}>
              makeSeatIssuer
            </tspan>
            {" の中"}
          </text>
        </g>
      </Reveal>

      <Arrow x={844} y={384} angle={180} length={214} progress={linkDraw} color={blue} />
      <Arrow x={1037} y={624} angle={-90} length={166} progress={issueLinkDraw} color={violet} />

      <Reveal x={462} y={384} progress={boxReveal}>
        <rect x={304} y={276} width={316} height={216} rx={22} fill={blue} />
        <CodeText x={462} y={325} fill={white}>
          nextSeat
        </CodeText>
        <rect x={328} y={366} width={268} height={102} rx={15} fill={white} />
        <g opacity={outgoingOpacity}>
          <CodeText x={462} y={417} fontSize={68}>
            {seat}
          </CodeText>
        </g>
        {incomingSeat !== undefined && (
          <Reveal x={462} y={417} progress={incomingReveal}>
            <CodeText x={462} y={417} fontSize={68}>
              {incomingSeat}
            </CodeText>
          </Reveal>
        )}
      </Reveal>

      <Reveal x={1037} y={384} progress={functionReveal}>
        <rect x={844} y={320} width={386} height={128} rx={22} fill={violet} />
        <CodeText x={1037} y={384} fill={white}>
          {"() => { … }"}
        </CodeText>
      </Reveal>
      <FocusFrame x={624} y={359} width={218} height={50} opacity={linkFocus} />
      <FocusFrame x={834} y={310} width={406} height={148} opacity={functionFocus} />

      <Reveal x={1037} y={672} progress={issueReveal}>
        <rect
          x={927}
          y={624}
          width={220}
          height={96}
          rx={18}
          fill={white}
          stroke={violet}
          strokeWidth={4}
        />
        <CodeText x={1037} y={672} fill={violet}>
          issue
        </CodeText>
      </Reveal>

      <Reveal x={1616} y={439} progress={resultsReveal}>
        <rect
          x={1436}
          y={274}
          width={360}
          height={330}
          rx={22}
          fill={white}
          stroke={grey}
          strokeWidth={4}
        />
        <text x={1616} y={324} fontSize={38} textAnchor="middle" dominantBaseline="central">
          <tspan fontFamily="JetBrains Mono" fontSize={48} fontWeight={700}>
            issue()
          </tspan>
          {" の結果"}
        </text>
      </Reveal>
      <ResultToken value={11} progress={firstResult} />
      <ResultToken value={12} progress={secondResult} />
      <FocusFrame x={1536} y={357} width={160} height={92} opacity={firstResultFocus} />
    </>
  );
}

const choices = [
  { letter: "A", value: 10, x: 448 },
  { letter: "B", value: 11, x: 960 },
  { letter: "C", value: 12, x: 1472 },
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
    <Reveal x={960} y={854} progress={reveal}>
      {choices.map(({ letter, value, x }) => (
        <g key={letter} transform={`translate(${x} 854)`}>
          <rect
            x={-174}
            y={-60}
            width={348}
            height={120}
            rx={20}
            fill={white}
            stroke={grey}
            strokeWidth={4}
          />
          <CodeText x={-110} y={0} fill={violet}>
            {letter}
          </CodeText>
          <CodeText x={0} y={0} fontSize={56}>
            {value}
          </CodeText>
          <Reveal x={106} y={0} progress={marks[letter]}>
            <path
              d={letter === "C" ? "M90 0 L101 11 L123 -12" : "M94 -12 L118 12 M118 -12 L94 12"}
              fill="none"
              stroke={letter === "C" ? green : red}
              strokeWidth={7}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Reveal>
        </g>
      ))}
    </Reveal>
  );
}
