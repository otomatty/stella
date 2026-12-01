// 文と動きの対応。6文の開始に合わせ、コマの時刻だけで描きます。
// 0: 左に貸出中の票 (phase・bookTitle・remainingDays) と「元の票」を出します。
// 1: 右に返却済みの新しい票と「新しい票」を出します。bookTitle の行は値がまだ空です。
// 2: 両方の票の bookTitle 行をピンクの枠で囲みます。
// 3: 枠を消し、灰色の矢印と「写す」を出し、白い札に載せた "海の図鑑" の写しが左の行から右の行へ移ります。元の値は残します。
// 4: 元の票の remainingDays 行を囲み、票の間の同じ高さに✕と「写さない」を出します。
// 5: 新しい票を囲み、下に「次の状態」の札を出します。
//
// 主な矩形 [x, y, 幅, 高さ]。
// 元の票 [140,280,640,400]、新しい票 [1140,280,640,400]。見出しは中心 [460,240]・[1460,240]。
// 行は票の中で [30, 100/192/284, 580, 80]。bookTitle 行は 元[170,472,580,80]・新[1170,472,580,80]。
// 矢印 x=810〜1110 (y=512)、「写す」中心[960,462]。✕の丸 中心[960,604] 半径40、「写さない」中心[960,684]。
// 「次の状態」の札 [1300,720,320,70]。最下端は y=790。字幕用の y>960 は空けます。

import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const grey = "#DDDDE2";
const sideGrey = "#B8B8C2";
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
const bookValue = '"海の図鑑"';

// 票の中の 1 行。等幅40pxの一文字を24pxに固定します。白い板は x=30〜610、文字は x=54 から。
// 値は 54 + (名前の文字数 + 1) × 24 から書きます。題名の値は和文を含むので幅を固定しません。
function SlipRow({
  y,
  property,
  value,
  color,
}: {
  y: number;
  property: string;
  value: string | null;
  color: string;
}) {
  const label = property + ":";
  return (
    <g>
      <rect x={30} y={y} width={580} height={80} rx={14} fill={white} />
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
        {value === null ? null : (
          <tspan x={54 + (label.length + 1) * 24} fill={color}>
            {value}
          </tspan>
        )}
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

// 貸出中の票。左上を原点に 640×400 で描きます。
function LentSlip() {
  return (
    <g>
      <rect width={640} height={400} rx={24} fill={blue} />
      <text
        x={320}
        y={52}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={44}
        fill={white}
      >
        貸出票・貸出中
      </text>
      <SlipRow y={100} property="phase" value={'"lent"'} color={blue} />
      <SlipRow y={192} property="bookTitle" value={bookValue} color={blue} />
      <SlipRow y={284} property="remainingDays" value="5" color={blue} />
    </g>
  );
}

// 返却済みの票。題名の値は動いてきた文字が入るので、ここでは書きません。
function ReturnedSlip() {
  return (
    <g>
      <rect width={640} height={400} rx={24} fill={grey} />
      <text x={320} y={52} textAnchor="middle" dominantBaseline="central" fontSize={44}>
        貸出票・返却済み
      </text>
      <SlipRow y={100} property="phase" value={'"returned"'} color={ink} />
      <SlipRow y={192} property="bookTitle" value={null} color={blue} />
    </g>
  );
}

export default function ReturnSlipCopy({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  const progress = (index: number, start: number, end: number) => {
    const beat = beats[index];
    const pace = beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 2.2) : 1;
    return interpolate(at(index), [start * pace, end * pace], [0, 1], clamp);
  };

  const opening = progress(0, 0, 0.5);
  const newSlip = progress(1, 0, 0.5);
  const titleFocus = progress(2, 0, 0.4);
  const titleFocusHide = progress(3, 0, 0.2);
  const arrow = progress(3, 0.1, 0.4);
  const copy = progress(3, 0.3, 0.9);
  const refuse = progress(4, 0, 0.4);
  const daysFocus = progress(4, 0, 0.4);
  const daysFocusHide = progress(5, 0, 0.2);
  const slipFocus = progress(5, 0, 0.4);
  const nextTag = progress(5, 0.3, 0.7);

  // 動く題名の文字の左端。元の行の値の位置 (140+54+11×24) から新しい行の同じ位置へ。
  const valueX = interpolate(copy, [0, 1], [458, 1458]);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      <g opacity={opening} transform={appear(460, 460, opening)}>
        <text x={460} y={240} textAnchor="middle" dominantBaseline="central" fontSize={40}>
          元の票
        </text>
        <g transform={translate(140, 280)}>
          <LentSlip />
        </g>
      </g>
      <g opacity={newSlip} transform={appear(1460, 460, newSlip)}>
        <text x={1460} y={240} textAnchor="middle" dominantBaseline="central" fontSize={40}>
          新しい票
        </text>
        <g transform={translate(1140, 280)}>
          <ReturnedSlip />
        </g>
      </g>
      <Focus x={170} y={472} width={580} height={80} show={titleFocus} hide={titleFocusHide} />
      <Focus x={1170} y={472} width={580} height={80} show={titleFocus} hide={titleFocusHide} />

      <g opacity={arrow} transform={appear(960, 512, arrow)}>
        <path d="M810 512 H1090" stroke={sideGrey} strokeWidth={10} strokeLinecap="round" />
        <path d="M1110 512 L1080 492 L1080 532 Z" fill={sideGrey} />
        <text x={960} y={462} textAnchor="middle" dominantBaseline="central" fontSize={40}>
          写す
        </text>
      </g>
      {/* 元の票の値は残したまま、同じ文字を新しい票へ写します。 */}
      <g opacity={copy > 0 ? 1 : 0}>
        {/* 白い札に載せて動かします。動き始めは元の値にぴったり重なり、票の青い縁や矢印の上でも読めます。 */}
        <rect x={valueX - 12} y={480} width={236} height={64} rx={12} fill={white} />
        <text
          x={valueX}
          y={512}
          dominantBaseline="central"
          fontFamily={mono}
          style={monoStyle}
          fontSize={40}
          fill={blue}
        >
          {bookValue}
        </text>
      </g>

      <Focus x={170} y={564} width={580} height={80} show={daysFocus} hide={daysFocusHide} />
      <g opacity={refuse} transform={appear(960, 604, refuse)}>
        <circle cx={960} cy={604} r={40} fill={pink} />
        <path
          d="M943 587 L977 621 M977 587 L943 621"
          stroke={white}
          strokeWidth={9}
          strokeLinecap="round"
        />
      </g>
      <g opacity={refuse} transform={appear(960, 684, refuse)}>
        <text x={960} y={684} textAnchor="middle" dominantBaseline="central" fontSize={40}>
          写さない
        </text>
      </g>

      <Focus x={1140} y={280} width={640} height={400} show={slipFocus} hide={0} />
      <g opacity={nextTag} transform={appear(1460, 755, nextTag)}>
        <rect x={1300} y={720} width={320} height={70} rx={16} fill={grey} />
        <text x={1460} y={755} textAnchor="middle" dominantBaseline="central" fontSize={40}>
          次の状態
        </text>
      </g>
    </svg>
  );
}
