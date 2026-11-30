// 文と動きの対応。6文の開始に合わせ、コマの時刻だけで描きます。
// 0: 中央に貸出中の貸出票 (残り5日)、左に「延ばす日数」の +3日 の札を出します。
// 1: 票の phase 行をピンクの枠で囲みます。
// 2: 枠を remainingDays 行へ移し、上に計算の板「5 + 3」を出し、続けて「= 8」を出します。
// 3: 元の票は右へ縮んで移り、残り8日の新しい票が中央に出ます。
// 4: 貸出中の票と計算の板を消し、返却済みの票を中央に出し、+3日 の札に✕と「足せない」を出します。
// 5: 返却済みの票を囲み、票の下に「元の値を返す」の札を出します。
//
// 主な矩形 [x, y, 幅, 高さ]。
// 票 (中央) [660,330,600,300]。計算の板 [660,130,600,110]。
// 元の票 (文3のあと) は 0.6 倍で [1500,360,360,180]、上に「元の票」[1680,330]。
// 延ばす日数の札 [160,420,320,120]、上の見出し [320,380]、✕の丸 中心[320,290] 半径48、「足せない」中心[320,590]。
// 「元の値を返す」の札 [800,680,320,70]。最下端は y=750。字幕用の y>960 は空けます。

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
const monoStyle = {
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const translate = (x: number, y: number) => "translate(" + x + " " + y + ")";
const appear = (x: number, y: number, progress: number) =>
  translate(x, y) + " scale(" + (0.94 + 0.06 * progress) + ") " + translate(-x, -y);

// 票の中の 1 行。等幅40pxの一文字を24pxに固定します。白い板は x=30〜570、文字は x=54 から。
// いちばん長い remainingDays の行も右に132px残ります。
function SlipRow({
  y,
  property,
  value,
  color,
}: {
  y: number;
  property: string;
  value: string;
  color: string;
}) {
  const label = property + ":";
  return (
    <g>
      <rect x={30} y={y} width={540} height={80} rx={14} fill={white} />
      <text
        x={54}
        y={y + 40}
        dominantBaseline="central"
        fontFamily={mono}
        style={monoStyle}
        fontSize={40}
        fill={ink}
        xmlSpace="preserve"
      >
        <tspan textLength={label.length * 24} lengthAdjust="spacingAndGlyphs">
          {label}
        </tspan>
        <tspan
          x={54 + (label.length + 1) * 24}
          textLength={value.length * 24}
          lengthAdjust="spacingAndGlyphs"
          fill={color}
        >
          {value}
        </tspan>
      </text>
    </g>
  );
}

// 枠は板の外側6px、線幅4px。現れるときだけ縮尺を変え、消えるときは不透明度だけです。
function Focus({
  x,
  y,
  width,
  height,
  show,
  hide,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  show: number;
  hide: number;
}) {
  return (
    <g opacity={show * (1 - hide)} transform={appear(x + width / 2, y + height / 2, show)}>
      <rect
        x={x - 6}
        y={y - 6}
        width={width + 12}
        height={height + 12}
        rx={20}
        fill="none"
        stroke={pink}
        strokeWidth={4}
      />
    </g>
  );
}

// 貸出票。左上を原点に 600×300 で描きます。days が null なら返却済みの票です。
function LoanSlip({ days }: { days: string | null }) {
  const lent = days !== null;
  return (
    <g>
      <rect width={600} height={300} rx={24} fill={lent ? blue : grey} />
      <text
        x={300}
        y={52}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={44}
        fill={lent ? white : ink}
      >
        {lent ? "貸出票・貸出中" : "貸出票・返却済み"}
      </text>
      <SlipRow
        y={100}
        property="phase"
        value={lent ? '"lent"' : '"returned"'}
        color={lent ? blue : ink}
      />
      {days === null ? null : (
        <SlipRow y={192} property="remainingDays" value={days} color={blue} />
      )}
    </g>
  );
}

export default function LoanSlipExtend({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  const progress = (index: number, start: number, end: number) => {
    const beat = beats[index];
    const pace = beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 2.2) : 1;
    return interpolate(at(index), [start * pace, end * pace], [0, 1], clamp);
  };

  const opening = progress(0, 0, 0.5);
  const pill = progress(0, 0.4, 0.9);
  const phaseFocus = progress(1, 0, 0.4);
  const phaseFocusHide = progress(2, 0, 0.2);
  const daysFocus = progress(2, 0.1, 0.4);
  const calc = progress(2, 0.2, 0.55);
  const result = progress(2, 0.6, 0.95);
  const daysFocusHide = progress(3, 0, 0.2);
  const oldMove = progress(3, 0.1, 0.5);
  const newSlip = progress(3, 0.4, 0.8);
  const lentGone = progress(4, 0, 0.3);
  const returned = progress(4, 0.3, 0.65);
  const refuse = progress(4, 0.6, 0.95);
  const returnedFocus = progress(5, 0, 0.4);
  const returnTag = progress(5, 0.3, 0.7);

  // 元の票: 中央 (660,330) 等倍 → 右 (1500,360) 0.6 倍。
  const oldX = interpolate(oldMove, [0, 1], [660, 1500]);
  const oldY = interpolate(oldMove, [0, 1], [330, 360]);
  const oldScale = interpolate(oldMove, [0, 1], [1, 0.6]);
  const lentOpacity = 1 - lentGone;

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      <g opacity={pill} transform={appear(320, 460, pill)}>
        <text x={320} y={380} textAnchor="middle" dominantBaseline="central" fontSize={40}>
          延ばす日数
        </text>
        <rect x={160} y={420} width={320} height={120} rx={24} fill={violet} />
        <text
          x={320}
          y={480}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={64}
          fill={white}
        >
          +3日
        </text>
      </g>
      <g opacity={refuse} transform={appear(320, 290, refuse)}>
        <circle cx={320} cy={290} r={48} fill={pink} />
        <path
          d="M300 270 L340 310 M340 270 L300 310"
          stroke={white}
          strokeWidth={10}
          strokeLinecap="round"
        />
      </g>
      <g opacity={refuse} transform={appear(320, 590, refuse)}>
        <text x={320} y={590} textAnchor="middle" dominantBaseline="central" fontSize={40}>
          足せない
        </text>
      </g>

      <g opacity={calc * lentOpacity} transform={appear(960, 185, calc)}>
        <rect x={660} y={130} width={600} height={110} rx={20} fill={grey} />
        <text
          x={880}
          y={185}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={mono}
          style={monoStyle}
          fontSize={72}
          xmlSpace="preserve"
        >
          5 + 3
        </text>
        <text
          x={1090}
          y={185}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={mono}
          style={monoStyle}
          fontSize={72}
          fill={blue}
          opacity={result}
          xmlSpace="preserve"
        >
          = 8
        </text>
      </g>

      {/* 元の票。新しい票を作っても書き換えず、右へ移すだけです。 */}
      <g
        opacity={opening * lentOpacity}
        transform={translate(oldX, oldY) + " scale(" + oldScale + ")"}
      >
        <g transform={appear(300, 150, opening)}>
          <LoanSlip days="5" />
        </g>
      </g>
      <g opacity={oldMove * lentOpacity} transform={appear(1680, 330, oldMove)}>
        <text x={1680} y={330} textAnchor="middle" dominantBaseline="central" fontSize={40}>
          元の票
        </text>
      </g>
      <Focus x={690} y={430} width={540} height={80} show={phaseFocus} hide={phaseFocusHide} />
      <Focus x={690} y={522} width={540} height={80} show={daysFocus} hide={daysFocusHide} />

      <g opacity={newSlip * lentOpacity} transform={translate(660, 330)}>
        <g transform={appear(300, 150, newSlip)}>
          <LoanSlip days="8" />
        </g>
      </g>

      <g opacity={returned} transform={translate(660, 330)}>
        <g transform={appear(300, 150, returned)}>
          <LoanSlip days={null} />
        </g>
      </g>
      <Focus x={660} y={330} width={600} height={300} show={returnedFocus} hide={0} />
      <g opacity={returnTag} transform={appear(960, 715, returnTag)}>
        <rect x={800} y={680} width={320} height={70} rx={16} fill={grey} />
        <text x={960} y={715} textAnchor="middle" dominantBaseline="central" fontSize={40}>
          元の値を返す
        </text>
      </g>
    </svg>
  );
}
