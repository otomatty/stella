// 文と動きの対応。7文の開始に合わせ、コマの時刻だけで描きます。
// 0: 「取り寄せ待ちの予約に、受け取る棚を割り当てます。」左のカードと棚の札、機械の順に出します。
// 1: 「予約と棚の名前を、割り当ての関数に渡します。」カードと札を右へ600px動かし、入口で隠します。
// 2: 「題名を写して、受け取り可能の予約を作ります。」✓、出口から出るカード、bookTitle枠の順です。
// 3: 「結果は ok が true で、新しい予約を持ちます。」枠を消し、カードの背面に板、上端に札を出します。
// 4: 「すでに受け取り可能の予約が、渡されることもあります。」成功の結果と✓を不透明度だけで消します。
//    左に「星の図鑑」・棚A-1のカードと、渡す棚C-2の札を出します。
// 5: 「この予約は、受け取り可能に変えられません。」カードと札が入口で隠れたあと、✕を出します。
// 6: 「結果は ok が false で、変えられない理由を持ちます。」失敗の板、okの札、案内の札の順です。
//
// 各文の終わりの主な矩形 [x, y, 幅, 高さ]。枠は線幅を含む外周です。
// 0〜6共通: 機械[680,300,560,340]、窓[712,332,496,90]、ランプ[888,463,144,144]、
//    入口[680,400,16,200]、出口[1224,400,16,200]。
// 0: 共通矩形に、待ちカード[80,230,520,316]、棚の札[80,600,520,110]。
//    白い行[100,320,480,96]・[100,430,480,96]、本[480,251.2,76.8,46.4]。
// 1: 共通矩形のみ。カードと札は右へ600px移動して非表示。
// 2: 共通矩形に、✓[916,496,88,78]、成功カード[1320,290,520,426]。
//    白い行[1340,380,480,96]・[1340,490,480,96]・[1340,600,480,96]、
//    本[1720,311.2,76.8,46.4]、bookTitle枠[1332,482,496,112]。
// 3: 文2の枠を消し、成功の板[1290,150,580,600]、okの札[1314,170,532,90]を追加。
// 4: 共通矩形に、受け取り可能カード[80,150,520,426]、棚の札[80,600,520,110]。
//    白い行[100,240,480,96]・[100,350,480,96]・[100,460,480,96]、
//    本[480,171.2,76.8,46.4]。成功の板・札・カード・✓は非表示。
// 5: 共通矩形と✕[922,497,76,76]のみ。カードと棚の札は右へ600px移動して非表示。
// 6: 文5の矩形に、失敗の板[1290,150,580,380]、okの札[1314,170,532,90]、
//    案内の札[1320,290,520,200]を追加。
// 独立した板・カード・札は重ならず、最下端はy=750。字幕用のy>940は空けます。
// 出入りの途中は入口・出口でクリップし、機械を最後に描いてカードの上下のはみ出しも隠します。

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
// 等幅の文字は合字を切り、一文字の幅を固定します。
const monoStyle = {
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const translate = (x: number, y: number) => "translate(" + x + " " + y + ")";
const appear = (x: number, y: number, progress: number) =>
  translate(x, y) + " scale(" + (0.94 + 0.06 * progress) + ") " + translate(-x, -y);
const cell = 21.6;

function MonoText({
  x,
  y,
  text,
  color = ink,
  size = 36,
}: {
  x: number;
  y: number;
  text: string;
  color?: string;
  size?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      dominantBaseline="central"
      fontFamily={mono}
      style={monoStyle}
      fontSize={size}
      textLength={text.length * size * 0.6}
      lengthAdjust="spacingAndGlyphs"
      xmlSpace="preserve"
      fill={color}
    >
      {text}
    </text>
  );
}

// 行の左余白は24px。最長のbookTitle行も右に31.2px残ります。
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
  const valueX = 44 + (label.length + 1) * cell;
  return (
    <g>
      <rect x={20} y={y} width={480} height={96} rx={14} fill={white} />
      <MonoText x={44} y={y + 48} text={label} />
      {japanese ? (
        <text y={y + 48} dominantBaseline="central" fontSize={36} fill={color}>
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
            x={valueX + cell + value.length * 36}
            fontFamily={mono}
            style={monoStyle}
            textLength={cell}
            lengthAdjust="spacingAndGlyphs"
          >
            {'"'}
          </tspan>
        </text>
      ) : (
        <MonoText x={valueX} y={y + 48} text={value} color={color} />
      )}
    </g>
  );
}

function RowFocus({ show, hide }: { show: number; hide: number }) {
  return (
    <g opacity={show * (1 - hide)} transform={appear(260, 248, show)}>
      <rect
        x={14}
        y={194}
        width={492}
        height={108}
        rx={20}
        fill="none"
        stroke={pink}
        strokeWidth={4}
      />
    </g>
  );
}

// 8-1-4の形をそのまま使い、右上へ移して0.8倍にします。
function OpenBook() {
  return (
    <g transform="translate(-89.6 0.4) scale(0.8)">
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
  title,
  shelf = "C-2",
  titleFocus = 0,
  titleBlur = 0,
}: {
  isReady: boolean;
  title: string;
  shelf?: string;
  titleFocus?: number;
  titleBlur?: number;
}) {
  const color = isReady ? blue : violet;
  return (
    <g>
      <rect width={520} height={isReady ? 426 : 316} rx={24} fill={color} />
      <text
        x={30}
        y={50}
        dominantBaseline="central"
        fontFamily="Noto Sans JP"
        fontSize={36}
        fill={white}
      >
        {isReady ? "受け取り可能" : "取り寄せ待ち"}
      </text>
      <OpenBook />
      <RecordRow y={90} property="phase" value={isReady ? '"ready"' : '"waiting"'} color={color} />
      <RecordRow y={200} property="bookTitle" value={title} color={color} japanese />
      {isReady && <RecordRow y={310} property="shelf" value={'"' + shelf + '"'} color={color} />}
      <RowFocus show={titleFocus} hide={titleBlur} />
    </g>
  );
}

function ShelfTag() {
  return (
    <g>
      <rect width={520} height={110} rx={20} fill={grey} />
      <text
        x={30}
        y={55}
        dominantBaseline="central"
        fontFamily="Noto Sans JP"
        fontSize={36}
        fill={ink}
      >
        棚の名前
      </text>
      <MonoText x={340} y={55} text={'"C-2"'} size={44} />
    </g>
  );
}

function Input({ ready, show, move }: { ready: boolean; show: number; move: number }) {
  const y = ready ? 150 : 230;
  const height = ready ? 426 : 316;
  return (
    <g clipPath="url(#shelf-assigner-input)" opacity={show * (1 - move)}>
      <g transform={translate(80 + 600 * move, y)}>
        <g transform={appear(260, height / 2, show)}>
          <ReservationCard
            isReady={ready}
            title={ready ? "星の図鑑" : "海の図鑑"}
            shelf={ready ? "A-1" : "C-2"}
          />
        </g>
      </g>
      <g transform={translate(80 + 600 * move, 600)}>
        <g transform={appear(260, 55, show)}>
          <ShelfTag />
        </g>
      </g>
    </g>
  );
}

function ResultBoard({ success, show, label }: { success: boolean; show: number; label: number }) {
  const height = success ? 600 : 380;
  const value = success ? "true" : "false";
  const x = 1580 - ((4 + value.length) * 26.4) / 2;
  return (
    <g>
      <g opacity={show} transform={appear(1580, 150 + height / 2, show)}>
        <rect x={1290} y={150} width={580} height={height} rx={28} fill={grey} />
      </g>
      <g opacity={label} transform={appear(1580, 215, label)}>
        <rect x={1314} y={170} width={532} height={90} rx={16} fill={white} />
        <MonoText x={x} y={215} text="ok: " size={44} />
        <MonoText x={x + 4 * 26.4} y={215} text={value} size={44} color={success ? blue : pink} />
      </g>
    </g>
  );
}

function Machine({
  show,
  check,
  checkHide,
  cross,
}: {
  show: number;
  check: number;
  checkHide: number;
  cross: number;
}) {
  return (
    <g opacity={show} transform={appear(960, 470, show)}>
      <rect x={680} y={300} width={560} height={340} rx={32} fill={grey} />
      <rect x={712} y={332} width={496} height={90} rx={16} fill={white} />
      <MonoText
        x={960 - ("prepareReservation".length * cell) / 2}
        y={377}
        text="prepareReservation"
      />
      <circle cx={960} cy={535} r={72} fill={white} />
      <rect x={680} y={400} width={16} height={200} fill={ink} />
      <rect x={1224} y={400} width={16} height={200} fill={ink} />
      <g opacity={check * (1 - checkHide)} transform={appear(960, 535, check)}>
        <path
          d="M926 535 L950 564 L994 506"
          fill="none"
          stroke={blue}
          strokeWidth={20}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g opacity={cross} transform={appear(960, 535, cross)}>
        <path
          d="M932 507 L988 563 M988 507 L932 563"
          fill="none"
          stroke={pink}
          strokeWidth={20}
          strokeLinecap="round"
        />
      </g>
    </g>
  );
}

export default function ShelfAssigner({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  const progress = (index: number, start: number, end: number) => {
    const beat = beats[index];
    const pace = beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 2.2) : 1;
    return interpolate(at(index), [start * pace, end * pace], [0, 1], clamp);
  };
  const firstShow = progress(0, 0, 0.5);
  const machineShow = progress(0, 0.25, 0.75);
  const firstMove = progress(1, 0, 1);
  const checkShow = progress(2, 0, 0.35);
  const outputShow = progress(2, 0.35, 0.6);
  const outputMove = progress(2, 0.35, 1.15);
  const titleFocus = progress(2, 1.15, 1.5);
  const titleBlur = progress(3, 0, 0.25);
  const successBoard = progress(3, 0.25, 0.65);
  const successLabel = progress(3, 0.65, 1);
  const successHide = progress(4, 0, 0.4);
  const secondShow = progress(4, 0, 0.5);
  const secondMove = progress(5, 0, 1);
  const crossShow = progress(5, 1, 1.4);
  const failureBoard = progress(6, 0, 0.4);
  const failureLabel = progress(6, 0.4, 0.75);
  const messageShow = progress(6, 0.75, 1.15);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      <defs>
        <clipPath id="shelf-assigner-input" clipPathUnits="userSpaceOnUse">
          <rect width={680} height={940} />
        </clipPath>
        <clipPath id="shelf-assigner-output" clipPathUnits="userSpaceOnUse">
          <rect x={1240} width={680} height={940} />
        </clipPath>
      </defs>
      <Input ready={false} show={firstShow} move={firstMove} />
      <Input ready show={secondShow} move={secondMove} />
      <g opacity={1 - successHide}>
        <ResultBoard success show={successBoard} label={successLabel} />
        <g clipPath="url(#shelf-assigner-output)">
          <g opacity={outputShow} transform={translate(720 + 600 * outputMove, 290)}>
            <g transform={appear(260, 213, outputShow)}>
              <ReservationCard
                isReady
                title="海の図鑑"
                titleFocus={titleFocus}
                titleBlur={titleBlur}
              />
            </g>
          </g>
        </g>
      </g>
      <ResultBoard success={false} show={failureBoard} label={failureLabel} />
      <g opacity={messageShow} transform={appear(1580, 390, messageShow)}>
        <rect x={1320} y={290} width={520} height={200} rx={16} fill={white} />
        <MonoText x={1350} y={350} text="message:" />
        <text
          x={1350}
          y={430}
          dominantBaseline="central"
          fontFamily="Noto Sans JP"
          fontSize={40}
          fill={ink}
        >
          すでに受け取り可能です
        </text>
      </g>
      {/* 出入りするカードと札より上に描きます。✓の退場では縮尺を変えません。 */}
      <Machine show={machineShow} check={checkShow} checkHide={successHide} cross={crossShow} />
    </svg>
  );
}
