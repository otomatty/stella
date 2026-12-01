// 文と動きの対応。7文の開始に合わせ、時刻だけで配置・縮尺・不透明度を決めます。
// 0: 「町の図書室で、本の貸出を受け付けます。」機械・本2冊・本の上の文字を出します。
// 1: 「貸せる本なら、貸出日数を返します。」青い本を口の真上へ運んで落とします。
//    入りきってから青い札を右へ出し、見出しとdaysの行だけを見せます。
// 2: 「返却待ちの本は、まだ貸せません。」紫の本と砂時計を口へ落とし、ランプを点灯します。
// 3: 「貸せないときは、日数の代わりに案内文を返します。」紫の札を出し、ランプを戻します。
// 4: 「二つの結果は、持っている項目が違います。」daysとmessageの行を囲みます。
// 5: 「どちらにも、成功したかを表す ok を付けます。」2行目の枠を消し、okの行を出します。
// 6: 「ok の値で、二つの結果を見分けられます。」okの行を囲み、「成功」「失敗」を出します。
//
// 各beat末尾の主な矩形[x,y,幅,高さ]。枠は線幅を含む外周、文字は配置用の領域です。
// 札のクリップは[800,0,1120,960]。青・紫とも開始位置x=-100からx=880へ送ります。
// 0〜6: 機械全体[120,320,620,460]。前面[120,420,560,360]、上面[120,320,620,100]、
//    側面[680,320,60,460]、口[280,355,300,20]、名札[150,465,500,90]、ランプ[602,702,36,36]。
// 0: 青い本[155,110,150,200]、紫の本[575,110,150,200]、砂時計[735,115,40,44]。
//    本の上の文字は青[166,54,128,40]、紫[538,54,224,40]。札はまだありません。
// 1: 青い本と文字は消え、紫の本・文字・砂時計は0と同じです。
//    青い札[880,90,900,380]、daysの板[910,320,840,110]。
// 2: 本・文字・砂時計はなく、青い札は1と同じです。ランプはピンクです。
// 3〜6: 青い札は1と同じ、紫の札[880,520,900,380]、messageの板[910,750,840,110]。
//    ランプは灰色です。見出しの領域は青[940,108,792,56]、紫[940,538,792,56]。
// 4: 2行目の枠の外周は青[902,312,856,126]、紫[902,742,856,126]。
// 5〜6: okの板は青[910,190,840,110]、紫[910,620,840,110]。2行目の枠はありません。
// 6: okの枠の外周は青[902,182,856,126]、紫[902,612,856,126]。
//    「成功」の領域[766,252,88,56]、「失敗」の領域[766,682,88,56]。

import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const violet = "#8330C7";
const grey = "#DDDDE2";
const topGrey = "#EEEEF1";
const sideGrey = "#B8B8C2";
const ink = "#0E0E10";
const pink = "#E62F9A";
const white = "#FFFFFF";
const mono = "JetBrains Mono, Noto Sans JP";
const monoStyle = {
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const translate = (x: number, y: number) => `translate(${x} ${y})`;
const appear = (x: number, y: number, amount: number) =>
  `${translate(x, y)} scale(${0.94 + 0.06 * amount}) ${translate(-x, -y)}`;

function Book({ waiting }: { waiting: boolean }) {
  return (
    <g>
      <rect x={-75} width={150} height={200} rx={12} fill={waiting ? violet : blue} />
      <rect x={-51} y={12} width={4} height={164} rx={2} fill={white} />
      <rect x={-63} y={180} width={126} height={10} rx={5} fill={white} />
      {waiting && <path d="M85 5 H125 L105 27 Z M105 27 L125 49 H85 Z" fill={pink} />}
    </g>
  );
}

// 手本のRecordRowを幅840pxに広げます。文字の左余白は30pxです。
// messageの値は日本語を含むため、textLengthで幅を縮めません。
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
      <rect x={30} y={y} width={840} height={110} rx={16} fill={white} />
      <text
        x={60}
        y={y + 55}
        dominantBaseline="central"
        fontFamily={mono}
        style={monoStyle}
        fontSize={48}
        fill={ink}
        xmlSpace="preserve"
      >
        <tspan textLength={label.length * 28.8} lengthAdjust="spacingAndGlyphs">
          {label}
        </tspan>
        <tspan
          x={60 + (label.length + 1) * 28.8}
          textLength={asciiValue ? value.length * 28.8 : undefined}
          lengthAdjust={asciiValue ? "spacingAndGlyphs" : undefined}
          fill={color}
        >
          {value}
        </tspan>
      </text>
    </g>
  );
}

// 手本と同じ、板の外側6px・線幅4pxの枠。消すときは不透明度だけを変えます。
function RowFocus({ y, show, hide }: { y: number; show: number; hide: number }) {
  return (
    <g opacity={show * (1 - hide)} transform={appear(450, y + 55, show)}>
      <rect
        x={24}
        y={y - 6}
        width={852}
        height={122}
        rx={22}
        fill="none"
        stroke={pink}
        strokeWidth={4}
      />
    </g>
  );
}

function RecordCard({
  waiting,
  ok,
  okFocus,
  detailFocus,
  detailBlur,
}: {
  waiting: boolean;
  ok: number;
  okFocus: number;
  detailFocus: number;
  detailBlur: number;
}) {
  const color = waiting ? violet : blue;
  return (
    <g>
      <rect width={900} height={380} rx={28} fill={color} />
      <text x={60} y={62} fontSize={44} fill={white}>
        {waiting ? "返却待ちの本の結果" : "貸せる本の結果"}
      </text>
      <g opacity={ok} transform={appear(450, 155, ok)}>
        <RecordRow y={100} property="ok" value={waiting ? "false" : "true"} color={color} />
      </g>
      <RecordRow
        y={230}
        property={waiting ? "message" : "days"}
        value={waiting ? '"返却待ちです"' : "14"}
        color={color}
      />
      <RowFocus y={100} show={okFocus} hide={0} />
      <RowFocus y={230} show={detailFocus} hide={detailBlur} />
    </g>
  );
}

export default function LoanCheckSlips({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  // 手本と同じ2.2秒基準で、短い文でも次の文の前に動きを終えます。
  const pace = (index: number) => {
    const beat = beats[index];
    return beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 2.2) : 1;
  };
  const progress = (index: number, start: number, end: number) =>
    interpolate(at(index), [start * pace(index), end * pace(index)], [0, 1], clamp);
  // RecordCardの手本と同じ補間で、0.94倍から等倍へ。バウンドせず必ず終点に達します。
  const enter = (index: number, delay = 0) => progress(index, delay, delay + 0.5);

  const opening = enter(0);
  const blueLabel = 1 - progress(1, 0, 0.2);
  const blueMove = progress(1, 0.2, 0.6);
  const blueDrop = progress(1, 0.65, 1.15);
  const bluePrint = progress(1, 1.25, 2.05);
  const violetLabel = 1 - progress(2, 0, 0.2);
  const violetMove = progress(2, 0.2, 0.6);
  const violetDrop = progress(2, 0.65, 1.15);
  const lamp = enter(2, 1.2);
  const lampOff = progress(3, 0, 0.25);
  const violetPrint = progress(3, 0.1, 1.1);
  const detailFocus = enter(4);
  const detailBlur = progress(5, 0, 0.25);
  const ok = enter(5, 0.3);
  const okFocus = enter(6);
  const resultLabels = enter(6, 0.25);
  const rows = { ok, okFocus, detailFocus, detailBlur };
  // 両方とも口の真上x=430へ水平に運んでから落とします。
  // 青の右端505と待機中の紫の左端575の間に70px残します。
  const blueX = 230 + 200 * blueMove;
  const violetX = 650 - 220 * violetMove;

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {/* y=960より下は字幕用。背景の机・床・壁は描きません。 */}
      <defs>
        <clipPath id="loan-check-book-path">
          <rect width={1920} height={365} />
        </clipPath>
        <clipPath id="loan-check-output">
          <rect x={800} width={1120} height={960} />
        </clipPath>
      </defs>

      <g opacity={opening} transform={appear(430, 550, opening)}>
        <path d="M120 420 L180 320 H740 L680 420 Z" fill={topGrey} />
        <path d="M680 420 L740 320 V680 L680 780 Z" fill={sideGrey} />
        <rect x={120} y={420} width={560} height={360} rx={24} fill={grey} />
        <rect x={280} y={355} width={300} height={20} rx={10} fill={ink} />
        <rect x={150} y={465} width={500} height={90} rx={16} fill={white} />
        <text x={400} y={510} textAnchor="middle" dominantBaseline="central" fontSize={52}>
          貸出受付
        </text>
        <circle cx={620} cy={720} r={18} fill={sideGrey} />
        <g opacity={lamp * (1 - lampOff)} transform={appear(620, 720, lamp)}>
          <circle cx={620} cy={720} r={18} fill={pink} />
        </g>
      </g>

      {/* 口の中央の高さ365pxで切り、落ちた本を前面には描きません。 */}
      <g clipPath="url(#loan-check-book-path)" opacity={opening}>
        <g transform={translate(blueX, 110 + 255 * blueDrop)}>
          <g transform={appear(0, 100, opening)}>
            <Book waiting={false} />
          </g>
        </g>
        <g transform={translate(violetX, 110 + 255 * violetDrop)}>
          <g transform={appear(0, 100, opening)}>
            <Book waiting />
          </g>
        </g>
      </g>
      <g opacity={opening * blueLabel} transform={appear(230, 74, opening)}>
        <text x={230} y={90} textAnchor="middle" fontSize={32}>
          貸せる本
        </text>
      </g>
      <g opacity={opening * violetLabel} transform={appear(650, 74, opening)}>
        <text x={650} y={90} textAnchor="middle" fontSize={32}>
          返却待ちの本
        </text>
      </g>

      {/* 札はx=800より左から送り出します。砂時計の右端x=775との間に25px残します。 */}
      <g clipPath="url(#loan-check-output)">
        <g opacity={bluePrint} transform={translate(-100 + 980 * bluePrint, 90)}>
          <g transform={appear(450, 190, bluePrint)}>
            <RecordCard waiting={false} {...rows} />
          </g>
        </g>
        <g opacity={violetPrint} transform={translate(-100 + 980 * violetPrint, 520)}>
          <g transform={appear(450, 190, violetPrint)}>
            <RecordCard waiting {...rows} />
          </g>
        </g>
      </g>

      <g opacity={resultLabels} transform={appear(810, 280, resultLabels)}>
        <text
          x={810}
          y={280}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={44}
          fill={blue}
        >
          成功
        </text>
      </g>
      <g opacity={resultLabels} transform={appear(810, 710, resultLabels)}>
        <text
          x={810}
          y={710}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={44}
          fill={violet}
        >
          失敗
        </text>
      </g>
    </svg>
  );
}
