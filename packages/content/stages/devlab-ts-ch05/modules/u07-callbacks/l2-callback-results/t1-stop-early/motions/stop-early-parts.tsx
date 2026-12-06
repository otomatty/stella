import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
const violet = "#8330C7";
const pink = "#E62F9A";
export const grey = "#DDDDE2";
const ink = "#0E0E10";
export const white = "#FFFFFF";
export const mono = "JetBrains Mono";
const green = "#15803D";
const red = "#B91C1C";

export const seat4X = 520;
export const seat8X = 820;
const seat11X = 1120;
export const seatTop = 256;
const seatWidth = 220;
const seatHeight = 148;
const choiceY = 815;
const choiceWidth = 244;
const choiceHeight = 110;
export const canUseStart = { x: 202, y: 330 };

export function useBeatProgress(beats: MotionProps["beats"]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  return (index: number, start: number, end: number) => {
    const beat = beats[index];
    const pace = beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 1.2) : 1;
    return interpolate(at(index), [start * pace, end * pace], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  };
}

export function Diagram({ children }: { children: ReactNode }) {
  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      textAnchor="middle"
      dominantBaseline="central"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {children}
    </svg>
  );
}

export function Reveal({
  x,
  y,
  show,
  children,
}: {
  x: number;
  y: number;
  show: number;
  children: ReactNode;
}) {
  return (
    <g opacity={show} transform={`translate(${x} ${y}) scale(${0.94 + 0.06 * show})`}>
      {children}
    </g>
  );
}

export function FocusFrame({
  width,
  height,
  opacity,
}: {
  width: number;
  height: number;
  opacity: number;
}) {
  return (
    <rect
      x={-width / 2 - 7}
      y={-height / 2 - 7}
      width={width + 14}
      height={height + 14}
      rx={25}
      fill="none"
      stroke={pink}
      strokeWidth={4}
      opacity={opacity}
    />
  );
}

function Mark({
  x,
  y,
  kind,
  show,
}: {
  x: number;
  y: number;
  kind: "check" | "cross";
  show: number;
}) {
  return (
    <Reveal x={x} y={y} show={show}>
      <circle r={21} fill={white} />
      <path
        d={kind === "check" ? "M-9 0 L-3 6 L10 -7" : "M-7 -7 L7 7 M7 -7 L-7 7"}
        fill="none"
        stroke={kind === "check" ? green : red}
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Reveal>
  );
}

function Seat({
  x,
  number,
  show,
  verdict,
  verdictShow = 0,
  focus = 0,
}: {
  x: number;
  number: number;
  show: number;
  verdict?: boolean;
  verdictShow?: number;
  focus?: number;
}) {
  return (
    <Reveal x={x} y={seatTop + seatHeight / 2} show={show}>
      <rect
        x={-seatWidth / 2}
        y={-seatHeight / 2}
        width={seatWidth}
        height={seatHeight}
        rx={22}
        fill={blue}
      />
      <text y={-23 * verdictShow} fontFamily={mono} fontSize={64} fill={white}>
        {number}
      </text>
      {verdict !== undefined && (
        <>
          <Reveal x={0} y={39} show={verdictShow}>
            <text fontFamily={mono} fontSize={48} fill={white}>
              {String(verdict)}
            </text>
          </Reveal>
          <Mark x={76} y={-40} kind={verdict ? "check" : "cross"} show={verdictShow} />
        </>
      )}
      <FocusFrame width={seatWidth} height={seatHeight} opacity={focus} />
    </Reveal>
  );
}

export function Seats({
  show,
  firstFocus = 0,
  firstVerdict = 0,
  secondVerdict = 0,
  skipped = 0,
}: {
  show: number;
  firstFocus?: number;
  firstVerdict?: number;
  secondVerdict?: number;
  skipped?: number;
}) {
  return (
    <>
      <Seat
        x={seat4X}
        number={4}
        show={show}
        focus={firstFocus}
        verdict={false}
        verdictShow={firstVerdict}
      />
      <Seat x={seat8X} number={8} show={show} verdict verdictShow={secondVerdict} />
      <g opacity={1 - 0.7 * skipped}>
        <Seat x={seat11X} number={11} show={show} />
      </g>
      <Reveal x={seat8X} y={451} show={show}>
        <text fontFamily={mono} fontSize={36}>
          seats
        </text>
      </Reveal>
      <Reveal x={seat11X} y={560} show={skipped}>
        <text fontSize={40}>呼ばれない</text>
      </Reveal>
    </>
  );
}

export function CanUseCard({ x, y, show }: { x: number; y: number; show: number }) {
  return (
    <Reveal x={x} y={y} show={show}>
      <rect x={-164} y={-66} width={328} height={132} rx={20} fill={violet} />
      <text y={-28} fontFamily={mono} fontSize={48} fill={white}>
        canUse
      </text>
      <text
        y={28}
        fontFamily={mono}
        fontSize={36}
        fill={white}
        style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
      >
        seatNo === 8
      </text>
    </Reveal>
  );
}

function Choice({
  x,
  letter,
  count,
  show,
  mark,
  focus = 0,
}: {
  x: number;
  letter: string;
  count: number;
  show: number;
  mark: number;
  focus?: number;
}) {
  return (
    <Reveal x={x} y={choiceY} show={show}>
      <rect
        x={-choiceWidth / 2}
        y={-choiceHeight / 2}
        width={choiceWidth}
        height={choiceHeight}
        rx={22}
        fill={grey}
      />
      <text x={-77} fontFamily={mono} fontSize={48}>
        {letter}
      </text>
      <text x={0} fontSize={48}>
        {count} 回
      </text>
      <Mark x={86} y={0} kind={letter === "B" ? "check" : "cross"} show={mark} />
      <FocusFrame width={choiceWidth} height={choiceHeight} opacity={focus} />
    </Reveal>
  );
}

export function Choices({
  show,
  aFocus = 0,
  aCross = 0,
  bCheck = 0,
  bFocus = 0,
  cCross = 0,
}: {
  show: number;
  aFocus?: number;
  aCross?: number;
  bCheck?: number;
  bFocus?: number;
  cCross?: number;
}) {
  return (
    <>
      <Choice x={seat4X} letter="A" count={1} show={show} mark={aCross} focus={aFocus} />
      <Choice x={seat8X} letter="B" count={2} show={show} mark={bCheck} focus={bFocus} />
      <Choice x={seat11X} letter="C" count={3} show={show} mark={cCross} />
    </>
  );
}
