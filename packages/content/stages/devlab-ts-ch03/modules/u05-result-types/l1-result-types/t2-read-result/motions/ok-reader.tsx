// 文と動きの対応。6文の開始に合わせ、時刻だけで配置・縮尺・不透明度を決めます。
// 0: 「結果を受け取ったら、先に ok を確かめます。」札2枚・空の画面2枚とokの枠を出します。
// 1: 「ok が true なら、成功の形です。」上の確認板と矢印を出し、下のokの枠を消します。
// 2: 「成功の形には、days があります。」上の枠をdaysへ移し、画面への矢印を出します。
//    daysの14を札の右外へ出し、上を通って画面の真上へ運び、拡大しながら中央へ降ろします。
// 3: 「ok が false なら、失敗の形です。」上の枠を消し、下のokの枠・確認板・矢印を出します。
// 4: 「失敗の形には days が無いので、代わりの日数を使います。」daysと✕を確認板に出します。
//    fallbackの0をカードの右外へ出し、上を通って画面の真上へ運び、拡大しながら降ろします。
// 5: 「ok を確かめた先でだけ、days を読みます。」札の枠を消し、確認板2枚を囲みます。
//
// 各文の終わりの主な矩形[x,y,幅,高さ]。枠は線幅込みの外周、文字は配置用の領域です。
// 0〜5: 成功の札[80,60,600,330]、失敗の札[80,490,600,330]。
//    見出し[110,81,520,50] / [110,511,520,50]。ベースラインは118 / 548。
//    白い行の板[110,150,540,90] / [110,260,540,90] / [110,580,540,90] / [110,690,540,90]。
//    上の画面の本体[1120,120,380,240]、白い内側[1140,140,340,200]。
//    下の画面の本体[1120,550,380,240]、白い内側[1140,570,340,200]。
// 0: okの枠[102,142,556,106] / [102,572,556,106]。画面の数字は空です。
// 1〜5: 上の確認板[760,150,280,180]、札→板の矢印[690,224,60,32]。
// 1: 上のokの枠[102,142,556,106]だけを残します。
// 2〜5: 板→画面の矢印[1050,224,60,32]、画面の14[1238,215,144,120]。
// 2: daysの枠[102,252,556,106]。14の中心は(285.2,305)→(720,305)→(720,36)
//    →(1310,36)→(1310,275)。最後の下降中に36pxから120pxへ広げ、そのまま画面に残します。
// 3〜5: 下の確認板[760,580,280,180]、札→板の矢印[690,654,60,32]。
// 3〜4: 下のokの枠[102,572,556,106]。上の札の枠はありません。
// 4〜5: 確認板のdays[840,701,86.4,36]、✕[944,705,28,28]。
//    板→画面の矢印[1050,654,60,32]。
//    fallbackのカード[1560,610,300,120]、左向き矢印[1510,654,40,32]。
//    画面の0[1274,645,72,120]。中心は(1830,670)→(1890,670)→(1890,470)
//    →(1310,470)→(1310,705)。最後の下降中に40pxから120pxへ広げ、そのまま画面に残します。
// 5: 確認板の枠[752,142,296,196] / [752,572,296,196]。札の枠はありません。

import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const violet = "#8330C7";
const pink = "#E62F9A";
const grey = "#DDDDE2";
const lightGrey = "#EEEEF1";
const sideGrey = "#B8B8C2";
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

// loan-check-slipsと同じ角丸・色分け。文字の左余白は24px、1字は21.6pxです。
function RecordRow({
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
  const label = `${property}:`;
  const asciiValue = /^[\x20-\x7E]+$/.test(value);
  return (
    <g>
      <rect x={110} y={y} width={540} height={90} rx={16} fill={white} />
      <text
        x={134}
        y={y + 45}
        dominantBaseline="central"
        fontFamily={mono}
        style={monoStyle}
        fontSize={36}
        fill={ink}
        xmlSpace="preserve"
      >
        <tspan textLength={label.length * 21.6} lengthAdjust="spacingAndGlyphs">
          {label}
        </tspan>
        <tspan
          x={134 + (label.length + 1) * 21.6}
          textLength={asciiValue ? value.length * 21.6 : undefined}
          lengthAdjust={asciiValue ? "spacingAndGlyphs" : undefined}
          fill={color}
        >
          {value}
        </tspan>
      </text>
    </g>
  );
}

function RecordCard({ waiting, show }: { waiting: boolean; show: number }) {
  const y = waiting ? 520 : 90;
  const color = waiting ? violet : blue;
  return (
    <g opacity={show} transform={appear(380, y + 150, show)}>
      <rect x={80} y={y - 30} width={600} height={330} rx={28} fill={color} />
      <text x={110} y={y + 28} fontSize={40} fill={white}>
        {waiting ? "返却待ちの本の結果" : "貸せる本の結果"}
      </text>
      <RecordRow y={y + 60} property="ok" value={waiting ? "false" : "true"} color={color} />
      <RecordRow
        y={y + 170}
        property={waiting ? "message" : "days"}
        value={waiting ? '"返却待ちです"' : "14"}
        color={color}
      />
    </g>
  );
}

function CheckBoard({
  waiting,
  show,
  missing = 0,
}: {
  waiting: boolean;
  show: number;
  missing?: number;
}) {
  const y = waiting ? 580 : 150;
  return (
    <g opacity={show} transform={appear(900, y + 90, show)}>
      <rect x={760} y={y} width={280} height={180} rx={24} fill={grey} />
      <text
        x={900}
        y={y + 55 - 17 * missing}
        dominantBaseline="central"
        textAnchor="middle"
        fontFamily={mono}
        style={monoStyle}
        fontSize={40}
      >
        {waiting ? "ok: false" : "ok: true"}
      </text>
      <text
        x={900}
        y={y + 120 - 30 * missing}
        dominantBaseline="central"
        textAnchor="middle"
        fontSize={40}
        fill={waiting ? violet : blue}
      >
        {waiting ? "失敗の形" : "成功の形"}
      </text>
      <g opacity={missing} transform={appear(906, y + 139, missing)}>
        <text
          x={840}
          y={y + 139}
          dominantBaseline="central"
          fontFamily={mono}
          style={monoStyle}
          fontSize={36}
          fill={sideGrey}
        >
          days
        </text>
        {/* 32×7.6の長方形を45度に交差させ、外周を28×28にします。 */}
        <g transform={`translate(958 ${y + 139})`} fill={pink}>
          <rect x={-16} y={-3.8} width={32} height={7.6} transform="rotate(45)" />
          <rect x={-16} y={-3.8} width={32} height={7.6} transform="rotate(-45)" />
        </g>
      </g>
    </g>
  );
}

function Display({ y, show }: { y: number; show: number }) {
  return (
    <g opacity={show} transform={appear(1310, y + 120, show)}>
      <rect x={1120} y={y} width={380} height={240} rx={24} fill={sideGrey} />
      <rect x={1140} y={y + 20} width={340} height={200} rx={12} fill={white} />
      <text x={1310} y={y + 55} dominantBaseline="central" textAnchor="middle" fontSize={32}>
        表示する日数
      </text>
    </g>
  );
}

function Arrow({
  x,
  y,
  show,
  left = false,
}: {
  x: number;
  y: number;
  show: number;
  left?: boolean;
}) {
  const width = left ? 40 : 60;
  return (
    <g opacity={show} transform={appear(x + width / 2, y, show)} fill={sideGrey}>
      <g transform={left ? `translate(${x + width} ${y}) scale(-1 1)` : `translate(${x} ${y})`}>
        <rect y={-8} width={width - 16} height={16} />
        <path d={`M${width - 16} -16 L${width} 0 L${width - 16} 16 Z`} />
      </g>
    </g>
  );
}

function NumberCopy({
  value,
  x,
  y,
  size,
  show,
  color,
}: {
  value: string;
  x: number;
  y: number;
  size: number;
  show: number;
  color: string;
}) {
  return (
    <g opacity={show} transform={appear(x, y, show)}>
      <text
        x={x}
        y={y}
        dominantBaseline="central"
        textAnchor="middle"
        fontFamily={mono}
        style={monoStyle}
        fontSize={size}
        fill={color}
        textLength={value.length * size * 0.6}
        lengthAdjust="spacingAndGlyphs"
      >
        {value}
      </text>
    </g>
  );
}

export default function OkReader({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  // 手本と同じ2.2秒基準。短い文でも次の文の前に動きを終えます。
  const pace = (index: number) => {
    const beat = beats[index];
    return beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 2.2) : 1;
  };
  const progress = (index: number, start: number, end: number) =>
    interpolate(at(index), [start * pace(index), end * pace(index)], [0, 1], clamp);
  const enter = (index: number, delay = 0) => progress(index, delay, delay + 0.5);
  const opening = enter(0);
  const success = enter(1);
  const days = enter(2);
  const failure = enter(3);
  const missing = enter(4);
  const fallback = enter(4, 0.5);
  const checked = enter(5);
  const upperMove = progress(2, 0.35, 2.15);
  const lowerMove = progress(4, 1, 2.15);
  // 出発元の札を右へ抜けてから、札と確認板の間を上がり、全体の上を通ります。
  const upperStops = [0, 0.2, 0.42, 0.72, 1];
  const upperX = interpolate(upperMove, upperStops, [285.2, 720, 720, 1310, 1310], clamp);
  const upperY = interpolate(upperMove, upperStops, [305, 305, 36, 36, 275], clamp);
  const upperSize = interpolate(upperMove, [0.72, 1], [36, 120], clamp);
  // カードの右外を上がり、上下の段の間を左へ通って、下の画面へ降ります。
  const lowerStops = [0, 0.12, 0.4, 0.7, 1];
  const lowerX = interpolate(lowerMove, lowerStops, [1830, 1890, 1890, 1310, 1310], clamp);
  const lowerY = interpolate(lowerMove, lowerStops, [670, 670, 470, 470, 705], clamp);
  const lowerSize = interpolate(lowerMove, [0.7, 1], [40, 120], clamp);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      <RecordCard waiting={false} show={opening} />
      <RecordCard waiting show={opening} />
      <Display y={120} show={opening} />
      <Display y={550} show={opening} />
      <Focus x={110} y={150} width={540} height={90} show={opening} hide={progress(2, 0, 0.25)} />
      <Focus x={110} y={580} width={540} height={90} show={opening} hide={progress(1, 0, 0.25)} />
      <Focus x={110} y={260} width={540} height={90} show={days} hide={progress(3, 0, 0.25)} />
      <Focus x={110} y={580} width={540} height={90} show={failure} hide={progress(5, 0, 0.25)} />
      <Arrow x={690} y={240} show={success} />
      <CheckBoard waiting={false} show={success} />
      <Arrow x={1050} y={240} show={days} />
      <Arrow x={690} y={670} show={failure} />
      <CheckBoard waiting show={failure} missing={missing} />
      <Arrow x={1050} y={670} show={missing} />
      <g opacity={fallback} transform={appear(1710, 670, fallback)}>
        <rect x={1560} y={610} width={300} height={120} rx={24} fill={lightGrey} />
        <text
          x={1710}
          y={670}
          dominantBaseline="central"
          textAnchor="middle"
          fontFamily={mono}
          style={monoStyle}
          fontSize={40}
          textLength={264}
          lengthAdjust="spacingAndGlyphs"
        >
          fallback: 0
        </text>
      </g>
      <Arrow x={1510} y={670} show={fallback} left />
      <NumberCopy
        value="14"
        x={upperX}
        y={upperY}
        size={upperSize}
        show={enter(2, 0.1)}
        color={blue}
      />
      <NumberCopy
        value="0"
        x={lowerX}
        y={lowerY}
        size={lowerSize}
        show={enter(4, 0.8)}
        color={ink}
      />
      <Focus x={760} y={150} width={280} height={180} show={checked} />
      <Focus x={760} y={580} width={280} height={180} show={checked} />
    </svg>
  );
}
