// 文と動きの対応。6文の開始に合わせ、時刻だけで配置・縮尺・不透明度を決めます。
// 0: 「return は、失敗の値を呼び出し元へ返します。」上段を出し、returnの板を囲みます。
//    紫の札を関数の左から窓の右端まで運びます。
// 1: 「呼び出し元は、次の行で ok を確かめられます。」上段の2行目をinkにして囲み、✓を出します。
// 2: 「throw は、例外を投げる構文です。」上段の枠を消し、下段を出してthrowの板を囲みます。
// 3: 「投げると、例外を扱う処理へ移ります。」処理の箱を出し、Errorの札をその上へ運びます。
// 4: 「呼び出し元の次の行へは、そのまま戻りません。」下段の2行目に✕を出します。
// 5: 「ここでは、受付の失敗を値として返します。」下段を0.35に薄め、上段のreturnと札を囲みます。
//
// 各文の終わりの主な矩形[x,y,幅,高さ]。枠は線幅込みの外周です。
// 0〜5: 上の窓[80,80,620,320]、帯[80,80,620,60]、内側[100,140,580,240]。
//    1行目[110,180,560,80]、2行目[110,290,560,80]。
//    関数の箱[1180,120,660,240]、returnの板[1210,230,600,90]、返った札[720,240,240,90]。
// 0: returnの枠[1202,222,616,106]。札の左上は(920,240)→(720,240)。
// 1〜5: ✓[618,312,36,36]。上の2行目はink。1だけ2行目の枠[102,282,576,96]。
// 2〜5: 下の窓[80,520,620,320]、帯[80,520,620,60]、内側[100,580,580,240]。
//    1行目[110,620,560,80]、2行目[110,730,560,80]。2行目は灰の文字のままです。
//    関数の箱[1180,560,660,240]、throwの板[1210,670,600,90]。
// 2〜4: throwの枠[1202,662,616,106]。
// 3〜5: 例外を扱う処理[760,860,360,80]、Errorの札[840,760,200,80]。
//    Errorの左上は(960,650)→(840,650)→(840,760)。窓と関数の間だけを通ります。
// 4〜5: ✕[618,752,36,36]。
// 5: 下段全体の不透明度0.35、returnの枠[1202,222,616,106]、札の枠[712,232,256,106]。

import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const violet = "#8330C7";
const pink = "#E62F9A";
const grey = "#DDDDE2";
const lightGrey = "#EEEEF1";
const muted = "#B8B8C2";
const ink = "#0E0E10";
const white = "#FFFFFF";
const mono = "JetBrains Mono, Noto Sans JP";
const monoStyle = {
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const appear = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount}) translate(${-x} ${-y})`;

function Focus({
  x,
  y,
  width,
  height,
  show,
  hide = 0,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  show: number;
  hide?: number;
}) {
  return (
    <g opacity={show * (1 - hide)} transform={appear(x + width / 2, y + height / 2, show)}>
      <rect
        x={x - 6}
        y={y - 6}
        width={width + 12}
        height={height + 12}
        rx={22}
        fill="none"
        stroke={pink}
        strokeWidth={4}
      />
    </g>
  );
}

function CallerWindow({ y, show, checked = 0 }: { y: number; show: number; checked?: number }) {
  return (
    <g opacity={show} transform={appear(390, y + 160, show)}>
      <rect x={80} y={y} width={620} height={320} rx={24} fill={blue} />
      <circle cx={115} cy={y + 30} r={8} fill={white} />
      <circle cx={143} cy={y + 30} r={8} fill={white} />
      <circle cx={171} cy={y + 30} r={8} fill={white} />
      <text x={210} y={y + 30} dominantBaseline="central" fontSize={32} fill={white}>
        呼び出し元
      </text>
      <rect x={100} y={y + 60} width={580} height={240} rx={12} fill={white} />
      <rect x={110} y={y + 100} width={560} height={80} rx={16} fill={lightGrey} />
      <text
        x={134}
        y={y + 140}
        dominantBaseline="central"
        fontFamily={mono}
        style={monoStyle}
        fontSize={36}
      >
        checkLoanDays(0)
      </text>
      <rect x={110} y={y + 210} width={560} height={80} rx={16} fill={lightGrey} />
      <text
        x={134}
        y={y + 250}
        dominantBaseline="central"
        fontFamily={mono}
        style={monoStyle}
        fontSize={36}
        fill={muted}
        opacity={1 - checked}
      >
        result.ok を確かめる
      </text>
      <g opacity={checked} transform={appear(370, y + 250, checked)}>
        <text
          x={134}
          y={y + 250}
          dominantBaseline="central"
          fontFamily={mono}
          style={monoStyle}
          fontSize={36}
        >
          result.ok を確かめる
        </text>
      </g>
    </g>
  );
}

function FunctionBox({ y, show, throws = false }: { y: number; show: number; throws?: boolean }) {
  return (
    <g opacity={show} transform={appear(1510, y + 120, show)}>
      <rect x={1180} y={y} width={660} height={240} rx={24} fill={grey} />
      <text
        x={1210}
        y={y + 60}
        dominantBaseline="central"
        fontFamily={mono}
        style={monoStyle}
        fontSize={40}
      >
        checkLoanDays
      </text>
      <rect x={1210} y={y + 110} width={600} height={90} rx={16} fill={white} />
      <text
        x={1234}
        y={y + 155}
        dominantBaseline="central"
        fontFamily={mono}
        style={monoStyle}
        fontSize={36}
      >
        {throws ? "throw new Error(…)" : "return { ok: false, … }"}
      </text>
    </g>
  );
}

function CheckMark({ show }: { show: number }) {
  return (
    <g opacity={show} transform={appear(636, 330, show)}>
      <path d="M618 330 L626 322 L632 328 L646 312 L654 320 L632 348 Z" fill={blue} />
    </g>
  );
}

function CrossMark({ show }: { show: number }) {
  return (
    <g opacity={show} transform={appear(636, 770, show)}>
      <path
        d="M618 760 L626 752 L636 762 L646 752 L654 760 L644 770 L654 780
        L646 788 L636 778 L626 788 L618 780 L628 770 Z"
        fill={pink}
      />
    </g>
  );
}

export default function ReturnOrThrow({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  const pace = (index: number) => {
    const beat = beats[index];
    return beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 2.2) : 1;
  };
  const progress = (index: number, start: number, end: number) =>
    interpolate(at(index), [start * pace(index), end * pace(index)], [0, 1], clamp);
  const enter = (index: number, delay = 0) => progress(index, delay, delay + 0.5);
  const opening = enter(0);
  const returned = enter(0, 0.5);
  const returnMove = progress(0, 0.65, 2.05);
  const checked = enter(1);
  const lower = enter(2);
  const handler = enter(3);
  const error = enter(3, 0.2);
  const errorMove = progress(3, 0.5, 2.05);
  const errorX = interpolate(errorMove, [0, 0.45, 1], [960, 840, 840], clamp);
  const errorY = interpolate(errorMove, [0, 0.45, 1], [650, 650, 760], clamp);
  const crossed = enter(4);
  const final = enter(5);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      <CallerWindow y={80} show={opening} checked={checked} />
      <FunctionBox y={120} show={opening} />
      <Focus x={1210} y={230} width={600} height={90} show={opening} hide={progress(1, 0, 0.25)} />
      <g transform={`translate(${920 - 200 * returnMove} 240)`} opacity={returned}>
        <g transform={appear(120, 45, returned)}>
          <rect width={240} height={90} rx={16} fill={violet} />
          <text
            x={120}
            y={45}
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily={mono}
            style={monoStyle}
            fontSize={36}
            fill={white}
          >
            ok: false
          </text>
        </g>
      </g>
      <Focus x={110} y={290} width={560} height={80} show={checked} hide={progress(2, 0, 0.25)} />
      <CheckMark show={checked} />

      <g opacity={1 - 0.65 * final}>
        <CallerWindow y={520} show={lower} />
        <FunctionBox y={560} show={lower} throws />
        <Focus x={1210} y={670} width={600} height={90} show={lower} hide={progress(5, 0, 0.25)} />
        <g opacity={handler} transform={appear(940, 900, handler)}>
          <rect x={760} y={860} width={360} height={80} rx={24} fill={lightGrey} />
          <text x={940} y={900} textAnchor="middle" dominantBaseline="central" fontSize={32}>
            例外を扱う処理
          </text>
        </g>
        <g transform={`translate(${errorX} ${errorY})`} opacity={error}>
          <g transform={appear(100, 40, error)}>
            <rect width={200} height={80} rx={16} fill={pink} />
            <text
              x={100}
              y={40}
              textAnchor="middle"
              dominantBaseline="central"
              fontFamily={mono}
              style={monoStyle}
              fontSize={36}
              fill={white}
            >
              Error
            </text>
          </g>
        </g>
        <CrossMark show={crossed} />
      </g>
      <Focus x={1210} y={230} width={600} height={90} show={final} />
      <Focus x={720} y={240} width={240} height={90} show={final} />
    </svg>
  );
}
