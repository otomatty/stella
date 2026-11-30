import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const violet = "#8330C7";
const grey = "#DDDDE2";
const topGrey = "#EEEEF1";
const sideGrey = "#B8B8C2";
const white = "#FFFFFF";
const ink = "#0E0E10";
const pink = "#E62F9A";
const mono = "JetBrains Mono";
// === も | も一文字ずつ見せます。等幅の text すべてにこの style を付けます。
const monoStyle = {
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const translate = (x: number, y: number) => "translate(" + x + " " + y + ")";

// 1-1-1 の人型・配色・角丸を引き継ぎ、横並びの待機場所に合わせて260×180にします。
function MemberCard({ value, color }: { value: string; color: string }) {
  return (
    <g>
      <rect x={-130} y={-90} width={260} height={180} rx={24} fill={color} />
      <circle cx={-96} cy={-53} r={12} fill={white} />
      <path d="M-116 -17 A20 20 0 0 1 -76 -17 Z" fill={white} />
      <text x={20} y={-30} textAnchor="middle" fontSize={40} fill={white}>
        会員番号
      </text>
      <text
        y={58}
        textAnchor="middle"
        fontFamily={mono}
        style={monoStyle}
        fontSize={64}
        fill={white}
      >
        {value}
      </text>
    </g>
  );
}

function Receipt({ value, color }: { value: string; color: string }) {
  return (
    <g>
      {/* 灰色の紙、折れた角、切り口。180pxの高さに収め、道から離して配置します。 */}
      <path
        d="M-150 -90 H118 L150 -58 V90 L120 80 L90 90 L60 80 L30 90 L0 80 L-30 90 L-60 80 L-90 90 L-120 80 L-150 90 Z"
        fill={grey}
      />
      <path d="M118 -90 V-58 H150 Z" fill={white} />
      <text y={-25} textAnchor="middle" fontSize={40}>
        受付票
      </text>
      <text
        y={52}
        textAnchor="middle"
        fontFamily={mono}
        style={monoStyle}
        fontSize={64}
        fill={color}
      >
        {value}
      </text>
    </g>
  );
}

// 1-1-1 の機械の前面と同じ、灰色の台に付けた白い角丸の型注釈パネル。
// 等幅40pxを1文字24pxに固定。白い板の左右に24px、語間に24pxを確保します。
function TypePanel({ union }: { union: boolean }) {
  const width = union ? 716 : 500;
  return (
    <g>
      <rect width={width} height={90} rx={16} fill={grey} />
      <rect x={10} y={10} width={width - 20} height={70} rx={12} fill={white} />
      <text x={34} y={58} fontFamily={mono} style={monoStyle} fontSize={40} xmlSpace="preserve">
        <tspan textLength={264} lengthAdjust="spacingAndGlyphs">
          memberCode:
        </tspan>
        <tspan x={322} textLength={144} lengthAdjust="spacingAndGlyphs" fill={violet}>
          string
        </tspan>
        {union && (
          <tspan x={490} textLength={24} lengthAdjust="spacingAndGlyphs" fill={ink}>
            |
          </tspan>
        )}
        {union && (
          <tspan x={538} textLength={144} lengthAdjust="spacingAndGlyphs" fill={blue}>
            number
          </tspan>
        )}
      </text>
    </g>
  );
}

// 文と動きの対応。7文の役割を保ち、時刻だけで配置と不透明度を決めます。
// 0: 28と"R-8"を左上に横並びで待機させ、本道の下に引数の型を置きます。
// 1: 28を本道へ下ろし、左の口から仕分け機に入れます。前面の条件を囲みます。
// 2: 28を上面の口から出し、枝道に沿ってreturnの出口まで上げます。
// 3: 28を出口へ吸い込み、右にtoFixed(0)の札と"28"の受付票を出します。
// 4: "R-8"を本道へ下ろし、左の口から入れ、右の口から出して本道の右端まで運びます。
// 5: 紫のカードを消し、右端の上にtoLowerCase()の札、下に"r-8"の受付票を出します。
// 6: 機械より右下のmemberCode: stringをくっきり見せ、ピンク枠と説明を足します。
//
// 各beat末尾の主要矩形[x,y,幅,高さ]。道路は背景、口とパネルは機械の部品です。
// 固定: 左の道[80,520,580,140]、右の道[1140,520,700,140]、枝道[830,180,140,226]。
// 機械[650,380,530,380]、条件パネル[672,450,456,150]、returnの出口[760,50,280,140]。
// 入口の型[80,800,716,90]、残る型[1080,790,500,90]。
// 0: 28[80,300,260,180]、R-8[360,300,260,180]。
// 1: 28は機械内で非表示、R-8は待機。2: 28[770,195,260,180]、R-8は待機。
// 3: R-8だけ待機。4: R-8[1580,500,260,180]。5・6: カードなし。
// 3以降: 数値の札[1170,70,280,60]、受付票[1160,160,300,180]。
// 5以降: 文字列の札[1510,410,350,60]、受付票[1600,750,300,180]。
// 6: ピンク枠の外周[1068,778,524,114]、説明[1120,904,440,52]。
// カードは左口x=660、上口y=406、右口x=1180で切り抜き、機械の面の後ろへ隠します。
export default function MemberSortingGate({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  const progress = (index: number, start: number, end: number) => {
    const beat = beats[index];
    const pace = beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 2.2) : 1;
    return interpolate(at(index), [start * pace, end * pace], [0, 1], clamp);
  };
  const opening = progress(0, 0, 0.4);
  const numberOntoLane = progress(1, 0, 0.5);
  const numberIn = progress(1, 0.6, 1.7);
  const numberUp = progress(2, 0.1, 2);
  const numberGone = progress(3, 0, 0.4);
  const numberPrint = progress(3, 0.5, 1.4);
  const stringOntoLane = progress(4, 0, 0.5);
  const stringIn = progress(4, 0.6, 1.1);
  const stringOut = progress(4, 1.2, 2.1);
  const stringGone = progress(5, 0, 0.3);
  const stringPrint = progress(5, 0.4, 1.4);
  const conclusion = progress(6, 0, 0.4);
  const machineFocus = progress(1, 0, 0.3) * (1 - progress(2, 0, 0.3));
  const returnFocus = progress(3, 0.5, 0.8) * (1 - progress(4, 0, 0.3));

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
        {/* 口の外だけを表示。待機場所、上の枝道、機械より右の本道をそれぞれ切り抜きます。 */}
        <clipPath id="member-sorting-card-path">
          <path d="M0 0 H660 V960 H0 Z M740 190 H1060 V406 H740 Z M1180 0 H1920 V960 H1180 Z" />
        </clipPath>
      </defs>
      <g opacity={opening}>
        {/* 太い帯を機械の左右で分けます。枝道は上面の口からreturnまでつながります。 */}
        <path d="M150 520 H660 V660 H150 A70 70 0 0 1 150 520 Z" fill={grey} />
        <path d="M1140 520 H1770 A70 70 0 0 1 1770 660 H1140 Z" fill={grey} />
        <rect x={830} y={180} width={140} height={226} rx={30} fill={grey} />

        <g transform={translate(80, 800)}>
          <TypePanel union />
        </g>

        {/* 1-1-1 と同じ上面・前面・右側面。三面とも単色で、前面に白い角丸の板を付けます。 */}
        <path d="M660 430 L700 380 H1180 L1140 430 Z" fill={topGrey} />
        <path d="M1140 430 L1180 380 V710 L1140 760 Z" fill={sideGrey} />
        <rect x={660} y={430} width={480} height={330} rx={24} fill={grey} />
        <rect x={800} y={396} width={200} height={20} rx={10} fill={ink} />
        <rect x={650} y={500} width={20} height={180} rx={10} fill={ink} />
        <rect x={1156} y={500} width={24} height={180} rx={10} fill={ink} />
        <rect x={672} y={450} width={456} height={150} rx={12} fill={white} />
        <text
          x={696}
          y={503}
          fontFamily={mono}
          style={monoStyle}
          fontSize={40}
          textLength={408}
          lengthAdjust="spacingAndGlyphs"
        >
          typeof memberCode
        </text>
        <text
          x={696}
          y={563}
          fontFamily={mono}
          style={monoStyle}
          fontSize={40}
          textLength={288}
          lengthAdjust="spacingAndGlyphs"
        >
          {'=== "number"'}
        </text>
        <text x={880} y={663} textAnchor="middle" fontSize={44}>
          仕分け機
        </text>
        <rect x={700} y={699} width={200} height={12} rx={6} fill={sideGrey} />
        <rect x={700} y={723} width={150} height={12} rx={6} fill={sideGrey} />
        <rect
          x={666}
          y={444}
          width={468}
          height={162}
          rx={18}
          fill="none"
          stroke={pink}
          strokeWidth={4}
          opacity={machineFocus}
        />

        <rect x={760} y={50} width={280} height={140} rx={16} fill={blue} />
        <rect x={780} y={70} width={240} height={65} rx={12} fill={white} />
        <text x={900} y={119} textAnchor="middle" fontFamily={mono} style={monoStyle} fontSize={48}>
          return
        </text>
        <rect x={800} y={162} width={200} height={18} rx={9} fill={ink} />
        <rect
          x={770}
          y={60}
          width={260}
          height={85}
          rx={18}
          fill="none"
          stroke={pink}
          strokeWidth={4}
          opacity={returnFocus}
        />

        <g opacity={0.22 + 0.78 * conclusion} transform={translate(1080, 790)}>
          <TypePanel union={false} />
        </g>
        <rect
          x={1070}
          y={780}
          width={520}
          height={110}
          rx={22}
          fill="none"
          stroke={pink}
          strokeWidth={4}
          opacity={conclusion}
        />
        <g opacity={conclusion}>
          <text x={1340} y={944} textAnchor="middle" fontSize={44}>
            ここには文字列だけ
          </text>
        </g>

        <g opacity={numberPrint}>
          <rect x={1170} y={70} width={280} height={60} rx={12} fill={grey} />
          <text
            x={1310}
            y={113}
            textAnchor="middle"
            fontFamily={mono}
            style={monoStyle}
            fontSize={40}
          >
            toFixed(0)
          </text>
          <g transform={translate(1310, 250)}>
            <Receipt value={'"28"'} color={blue} />
          </g>
        </g>
        <g opacity={stringPrint}>
          <rect x={1510} y={410} width={350} height={60} rx={12} fill={grey} />
          <text
            x={1685}
            y={453}
            textAnchor="middle"
            fontFamily={mono}
            style={monoStyle}
            fontSize={40}
          >
            toLowerCase()
          </text>
          <g transform={translate(1750, 840)}>
            <Receipt value={'"r-8"'} color={violet} />
          </g>
        </g>

        {/* 口を通るときは面に隠れます。28は上へ、R-8は機械の右から一直線に進みます。 */}
        <g clipPath="url(#member-sorting-card-path)">
          <g
            opacity={1 - numberGone}
            transform={translate(
              210 + 690 * numberIn,
              390 + 200 * numberOntoLane - 305 * numberUp - 200 * numberGone,
            )}
          >
            <MemberCard value="28" color={blue} />
          </g>
          <g
            opacity={1 - stringGone}
            transform={translate(
              490 + 410 * stringIn + 810 * stringOut,
              390 + 200 * stringOntoLane,
            )}
          >
            <MemberCard value={'"R-8"'} color={violet} />
          </g>
        </g>
      </g>
    </svg>
  );
}
