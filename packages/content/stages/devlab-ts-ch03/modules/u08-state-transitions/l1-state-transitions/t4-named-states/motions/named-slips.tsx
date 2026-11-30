// 文と動きの対応。7文の開始に合わせ、コマの時刻だけで描きます。
// 0: 「町の図書室の予約には、取り寄せ待ちと受け取り可能があります。」左、右の順にカードを出します。
// 1: 「どちらの予約にも、題名の bookTitle があります。」両方のbookTitle行を囲みます。
// 2: 「受け取る棚の shelf は、受け取り可能の予約だけが持ちます。」bookTitle枠を消してからshelf枠を出します。
// 3: 「取り寄せ待ちの形に、WaitingReservation と名前を付けます。」shelf枠を消し、左の名札と留め具を出します。
// 4: 「受け取り可能の形には、ReadyReservation と名前を付けます。」右の名札と留め具を出します。
// 5: 「二つの名前は、縦棒でつなげます。」型の板を出し、板の中に WaitingReservation・ | ・ReadyReservation を
//    左から順にその場で出します。名札は上に残します。
// 6: 「つないだ型に、Reservation と名前を付けます。」type Reservation = と ; を出し、Reservationを囲みます。
//
// 各文の終わりの主な矩形 [x, y, 幅, 高さ]。枠は線幅を含む外周です。
// 0〜6共通: 左カード[140,200,760,370]、右カード[1020,200,760,490]。
// カード内の白い行: 左[180,310,680,100]・[180,430,680,100]、
//    右[1060,310,680,100]・[1060,430,680,100]・[1060,550,680,100]。
// 本のアイコン: 左[750,226,96,58]、右[1630,226,96,58]。
// 0: 共通矩形。名札・枠・型の板は非表示。
// 1: 共通矩形に、bookTitle枠を左[172,422,696,116]、右[1052,422,696,116]で追加。
// 2: 共通矩形に、右のshelf枠[1052,542,696,116]。bookTitle枠は非表示。
// 3: 共通矩形に、左名札[210,60,620,100]・留め具[508,160,24,30]を追加。枠は非表示。
// 4: 文3の矩形に、右名札[1090,60,620,100]・留め具[1388,160,24,30]を追加。
// 5: 文4の矩形に、型の板[110,760,1700,130]・内側の白い板[126,776,1668,98]を追加。
//    板の文字領域: WaitingReservation[722.4,803,475.2,44]、 | [1197.6,803,79.2,44]、
//    ReadyReservation[1276.8,803,422.4,44]。前置きと末尾の ; は非表示。
// 6: 文5の矩形に、前置き[220.8,803,501.6,44]・末尾の ; [1699.2,803,26.4,44]、
//    Reservation枠[344.8,787,306.4,76]を追加。
// 指定の型の行は実際には57文字。指定の左端220.8と一文字26.4を保ち、全幅は1504.8です。
// 独立した板・カード・札は重ならず、最下端はy=890。字幕用のy>940は空けます。

import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const violet = "#8330C7";
const grey = "#DDDDE2";
const ink = "#0E0E10";
const pink = "#E62F9A";
const white = "#FFFFFF";
const mono = "JetBrains Mono";
// | も一文字として見せます。等幅の text すべてにこの style を付けます。
const monoStyle = {
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const translate = (x: number, y: number) => "translate(" + x + " " + y + ")";
const appear = (x: number, y: number, progress: number) =>
  translate(x, y) + " scale(" + (0.94 + 0.06 * progress) + ") " + translate(-x, -y);
const cell = 26.4;
const lineX = 220.8;
const prefix = "type Reservation = ";
const waiting = "WaitingReservation";
const separator = " | ";
const ready = "ReadyReservation";
const waitingX = lineX + prefix.length * cell;
const separatorX = waitingX + waiting.length * cell;
const readyX = separatorX + separator.length * cell;
const semicolonX = readyX + ready.length * cell;
const reservationX = lineX + "type ".length * cell;
const reservationWidth = "Reservation".length * cell;

function MonoText({
  x,
  y,
  text,
  color = ink,
  size = 44,
  bold = false,
}: {
  x: number;
  y: number;
  text: string;
  color?: string;
  size?: number;
  bold?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      dominantBaseline="central"
      fontFamily={mono}
      style={monoStyle}
      fontSize={size}
      fontWeight={bold ? 700 : 400}
      textLength={text.length * size * 0.6}
      lengthAdjust="spacingAndGlyphs"
      xmlSpace="preserve"
      fill={color}
    >
      {text}
    </text>
  );
}

// 行内の左右に30px以上を残します。日本語の四文字は一文字44pxで並べます。
function RecordRow({
  y,
  property,
  value,
  color,
  japanese = false,
}: {
  y: number;
  property: string;
  value: string;
  color: string;
  japanese?: boolean;
}) {
  const label = property + ":";
  const valueX = 70 + (label.length + 1) * cell;
  return (
    <g>
      <rect x={40} y={y} width={680} height={100} rx={16} fill={white} />
      <MonoText x={70} y={y + 50} text={label} />
      {japanese ? (
        <text y={y + 50} dominantBaseline="central" fontSize={44} fill={color}>
          <tspan
            x={valueX}
            fontFamily={mono}
            style={monoStyle}
            textLength={cell}
            lengthAdjust="spacingAndGlyphs"
          >
            {'"'}
          </tspan>
          <tspan x={valueX + cell} fontFamily="Noto Sans JP">
            {value}
          </tspan>
          <tspan
            x={valueX + cell + value.length * 44}
            fontFamily={mono}
            style={monoStyle}
            textLength={cell}
            lengthAdjust="spacingAndGlyphs"
          >
            {'"'}
          </tspan>
        </text>
      ) : (
        <MonoText x={valueX} y={y + 50} text={value} color={color} />
      )}
    </g>
  );
}

// 枠は行の外側6px、線幅4px。消えるときは不透明度だけです。
function RowFocus({ y, show, hide }: { y: number; show: number; hide: number }) {
  return (
    <g opacity={show * (1 - hide)} transform={appear(380, y + 50, show)}>
      <rect
        x={34}
        y={y - 6}
        width={692}
        height={112}
        rx={22}
        fill="none"
        stroke={pink}
        strokeWidth={4}
      />
    </g>
  );
}

function OpenBook() {
  return (
    <g>
      <path d="M658 34 Q636 26 612 30 L612 80 Q636 76 658 84 Z" fill={white} />
      <path d="M662 34 Q684 26 708 30 L708 80 Q684 76 662 84 Z" fill={white} />
      <rect x={620} y={44} width={30} height={4} rx={2} fill={grey} />
      <rect x={620} y={56} width={30} height={4} rx={2} fill={grey} />
      <rect x={670} y={44} width={30} height={4} rx={2} fill={grey} />
      <rect x={670} y={56} width={30} height={4} rx={2} fill={grey} />
    </g>
  );
}

function ReservationCard({
  isReady,
  titleFocus,
  titleBlur,
  shelfFocus,
  shelfBlur,
}: {
  isReady: boolean;
  titleFocus: number;
  titleBlur: number;
  shelfFocus: number;
  shelfBlur: number;
}) {
  const color = isReady ? blue : violet;
  return (
    <g>
      <rect width={760} height={isReady ? 490 : 370} rx={28} fill={color} />
      <text x={60} y={64} dominantBaseline="central" fontSize={44} fill={white}>
        <tspan fontFamily="Noto Sans JP">{isReady ? "受け取り可能" : "取り寄せ待ち"}</tspan>
      </text>
      <OpenBook />
      <RecordRow y={110} property="phase" value={isReady ? '"ready"' : '"waiting"'} color={color} />
      <RecordRow y={230} property="bookTitle" value="海の図鑑" color={color} japanese />
      {isReady && <RecordRow y={350} property="shelf" value={'"C-2"'} color={color} />}
      <RowFocus y={230} show={titleFocus} hide={titleBlur} />
      {isReady && <RowFocus y={350} show={shelfFocus} hide={shelfBlur} />}
    </g>
  );
}

function NameTag({
  x,
  text,
  color,
  show,
}: {
  x: number;
  text: string;
  color: string;
  show: number;
}) {
  return (
    <g opacity={show}>
      <g transform={appear(x, 175, show)}>
        <rect x={x - 12} y={160} width={24} height={30} rx={6} fill={grey} />
      </g>
      <g transform={appear(x, 110, show)}>
        <rect x={x - 310} y={60} width={620} height={100} rx={20} fill={color} />
        <MonoText x={x - (text.length * 28.8) / 2} y={110} text={text} size={48} color={white} />
      </g>
    </g>
  );
}

function NameCopy({
  fromX,
  toX,
  text,
  color,
  show,
  move,
}: {
  fromX: number;
  toX: number;
  text: string;
  color: string;
  show: number;
  move: number;
}) {
  const size = 48 - 4 * move;
  const centerX = fromX + (toX + (text.length * cell) / 2 - fromX) * move;
  const y = 110 + (825 - 110) * move;
  return (
    <g opacity={show} transform={appear(centerX, y, show)}>
      <MonoText
        x={centerX - (text.length * size * 0.6) / 2}
        y={y}
        text={text}
        size={size}
        color={color}
      />
    </g>
  );
}

export default function NamedSlips({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  const progress = (index: number, start: number, end: number) => {
    const beat = beats[index];
    const pace = beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 2.2) : 1;
    return interpolate(at(index), [start * pace, end * pace], [0, 1], clamp);
  };
  const leftShow = progress(0, 0, 0.5);
  const rightShow = progress(0, 0.2, 0.7);
  const titleFocus = progress(1, 0, 0.4);
  const titleBlur = progress(2, 0, 0.25);
  const shelfFocus = progress(2, 0.3, 0.65);
  const shelfBlur = progress(3, 0, 0.25);
  const leftName = progress(3, 0, 0.5);
  const rightName = progress(4, 0, 0.5);
  const board = progress(5, 0, 0.4);
  const waitingShow = progress(5, 0.4, 0.8);
  const bar = progress(5, 0.8, 1.1);
  const readyShow = progress(5, 1.1, 1.5);
  const declaration = progress(6, 0, 0.4);
  const nameFocus = progress(6, 0.5, 0.85);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      <g opacity={board} transform={appear(960, 825, board)}>
        <rect x={110} y={760} width={1700} height={130} rx={20} fill={grey} />
        <rect x={126} y={776} width={1668} height={98} rx={14} fill={white} />
      </g>
      <NameCopy
        fromX={520}
        toX={waitingX}
        text={waiting}
        color={violet}
        show={waitingShow}
        move={1}
      />
      <NameCopy fromX={1400} toX={readyX} text={ready} color={blue} show={readyShow} move={1} />
      <g opacity={bar} transform={appear(separatorX + (separator.length * cell) / 2, 825, bar)}>
        <MonoText x={separatorX} y={825} text={separator} />
      </g>
      <g opacity={declaration}>
        <g transform={appear(lineX + (prefix.length * cell) / 2, 825, declaration)}>
          <MonoText x={lineX} y={825} text="type " />
          <MonoText x={reservationX} y={825} text="Reservation" bold />
          <MonoText x={reservationX + reservationWidth} y={825} text=" = " />
        </g>
        <g transform={appear(semicolonX + cell / 2, 825, declaration)}>
          <MonoText x={semicolonX} y={825} text=";" />
        </g>
      </g>
      <g
        opacity={nameFocus}
        transform={appear(reservationX + reservationWidth / 2, 825, nameFocus)}
      >
        <rect
          x={reservationX - 6}
          y={789}
          width={reservationWidth + 12}
          height={72}
          rx={12}
          fill="none"
          stroke={pink}
          strokeWidth={4}
        />
      </g>

      <g opacity={leftShow} transform={translate(140, 200)}>
        <g transform={appear(380, 185, leftShow)}>
          <ReservationCard
            isReady={false}
            titleFocus={titleFocus}
            titleBlur={titleBlur}
            shelfFocus={0}
            shelfBlur={0}
          />
        </g>
      </g>
      <g opacity={rightShow} transform={translate(1020, 200)}>
        <g transform={appear(380, 245, rightShow)}>
          <ReservationCard
            isReady
            titleFocus={titleFocus}
            titleBlur={titleBlur}
            shelfFocus={shelfFocus}
            shelfBlur={shelfBlur}
          />
        </g>
      </g>
      <NameTag x={520} text={waiting} color={violet} show={leftName} />
      <NameTag x={1400} text={ready} color={blue} show={rightName} />
    </svg>
  );
}
