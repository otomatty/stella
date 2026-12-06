// 文と動きの対応 (左にコード、右に図)
// 問題 0: seats・canUse・選択肢を出す。
// 答え 0〜2: B と A に印を付け、B を囲む。3〜6: canUse の札を移し、席の箱に判定結果を出す。
// 8〜9: 11 を薄くして「呼ばれない」を出し、C に印を付ける。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// コード [24,317,976,326]。席は [1075,286,200,132]・[1360,286,200,132]・[1645,286,200,132]。
// canUse は初期位置 [1196,472,244,96]、4 の下 [1053,437,244,96]、8 の下 [1338,437,244,96]。
// 選択肢は [1063,694,224,92]・[1348,694,224,92]・[1633,694,224,92]。

import type { ReactNode } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { fadeAt } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const grey = "#DDDDE2";
export const ink = "#0E0E10";
export const white = "#FFFFFF";
export const mono = "JetBrains Mono";
export const japanese = "Noto Sans JP";

const centers = [1175, 1460, 1745] as const;
export const [seat4X, seat8X] = centers;
export const seatTop = 286;
const seatWidth = 200;
const seatHeight = 132;
const choiceY = 740;
const choiceWidth = 224;
const choiceHeight = 92;
export const canUseStart = { x: 1318, y: 520 };
export const canUseUnderSeatY = 485;

export const codeLines = [
  "for (const seatNo of seats) {",
  "  if (canUseDesk(seatNo)) {",
  "    return true;",
  "  }",
  "}",
  "return false;",
];
export const codePane = { x: 24, y: 317, width: 976, fontSize: 30 };

export function useBeatProgress(beats: MotionProps["beats"]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const progress = (index: number, start: number, end: number) => {
    const beat = beats[index];
    const pace = Math.min(1, (beat.end - beat.start) / 1.2);
    return fadeAt(time, beat.start + start * pace, (end - start) * pace);
  };
  return { time, progress };
}

export function Diagram({ code, children }: { code: ReactNode; children: ReactNode }) {
  return (
    <svg width={1920} height={1080} fill={ink} style={{ backgroundColor: white }}>
      {code}
      <g fontFamily={japanese} textAnchor="middle" dominantBaseline="central">
        {children}
      </g>
    </svg>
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

function Mark({ x, y, check, show }: { x: number; y: number; check: boolean; show: number }) {
  return (
    <g opacity={show} transform={`translate(${x} ${y})`}>
      <circle r={18} fill={white} />
      <path
        d={check ? "M-9 0 L-3 6 L10 -7" : "M-7 -7 L7 7 M7 -7 L-7 7"}
        fill="none"
        stroke={check ? "#15803D" : "#B91C1C"}
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

function Seat({
  x,
  number,
  opacity = 1,
  verdict,
  verdictShow = 0,
}: {
  x: number;
  number: number;
  opacity?: number;
  verdict?: boolean;
  verdictShow?: number;
}) {
  return (
    <g opacity={opacity} transform={`translate(${x} ${seatTop + seatHeight / 2})`}>
      <rect
        x={-seatWidth / 2}
        y={-seatHeight / 2}
        width={seatWidth}
        height={seatHeight}
        rx={22}
        fill={blue}
      />
      <text y={-23 * verdictShow} fontFamily={mono} fontSize={56} fill={white}>
        {number}
      </text>
      {verdict !== undefined && (
        <>
          <text y={34} fontFamily={mono} fontSize={36} fill={white} opacity={verdictShow}>
            {String(verdict)}
          </text>
          <Mark x={69} y={-34} check={verdict} show={verdictShow} />
        </>
      )}
    </g>
  );
}

export function Seats({
  show = 1,
  firstVerdict = 0,
  secondVerdict = 0,
  skipped = 0,
}: {
  show?: number;
  firstVerdict?: number;
  secondVerdict?: number;
  skipped?: number;
}) {
  const seat11X = centers[2];
  return (
    <g opacity={show}>
      <text
        x={seat4X - seatWidth / 2}
        y={249}
        textAnchor="start"
        fontFamily={mono}
        fontSize={36}
        fill={blue}
      >
        seats
      </text>
      <Seat x={seat4X} number={4} verdict={false} verdictShow={firstVerdict} />
      <Seat x={seat8X} number={8} verdict verdictShow={secondVerdict} />
      <Seat x={seat11X} number={11} opacity={1 - 0.65 * skipped} />
      <text x={seat11X} y={canUseUnderSeatY} fontSize={32} opacity={skipped}>
        呼ばれない
      </text>
    </g>
  );
}

export function CanUseCard({ x, y, show = 1 }: { x: number; y: number; show?: number }) {
  return (
    <g opacity={show} transform={`translate(${x} ${y})`}>
      <rect x={-122} y={-48} width={244} height={96} rx={18} fill={violet} />
      <g fontFamily={mono} fill={white} style={{ fontVariantLigatures: "none" }}>
        <text y={-20} fontSize={36}>
          canUse
        </text>
        <text y={21} fontSize={30}>
          seatNo === 8
        </text>
      </g>
    </g>
  );
}

const options = ["A", "B", "C"] as const;

export function Choices({
  show = 1,
  aCross = 0,
  bCheck = 0,
  bFocus = 0,
  cCross = 0,
}: {
  show?: number;
  aCross?: number;
  bCheck?: number;
  bFocus?: number;
  cCross?: number;
}) {
  const marks = [aCross, bCheck, cCross];
  return (
    <g opacity={show}>
      {options.map((letter, index) => (
        <g key={letter} transform={`translate(${centers[index]} ${choiceY})`}>
          <rect
            x={-choiceWidth / 2}
            y={-choiceHeight / 2}
            width={choiceWidth}
            height={choiceHeight}
            rx={22}
            fill={grey}
          />
          <text x={-70} fontFamily={mono} fontSize={38}>
            {letter}
          </text>
          <text fontSize={38}>{index + 1} 回</text>
          <Mark x={77} y={0} check={letter === "B"} show={marks[index]} />
          {letter === "B" && (
            <FocusFrame width={choiceWidth} height={choiceHeight} opacity={bFocus} />
          )}
        </g>
      ))}
    </g>
  );
}
