// 文と動きの対応。6文の開始に合わせ、時刻だけで配置・縮尺・不透明度を決めます。
// 0: 「貸出日数を入力して、受付で確かめます。」窓・機械・入力値14を出します。
// 1: 「貸出日数は、1日以上にします。」条件の板を出して囲みます。
// 2: 「14日なら、成功の結果を返します。」枠を消し、14を口へ運び、成功の札を出します。
// 3: 「0日が入力されることもあります。」成功の札を消し、入力を0に替えて囲みます。
// 4: 「0日なら、案内文が入った失敗の結果を返します。」枠を消し、0を口へ運びます。
//    ランプをピンクにし、失敗の札を出します。
// 5: 「呼び出し元は、受け取った案内を画面に出せます。」ランプを戻し、案内と枠2つを出します。
//
// 各文の終わりの主な矩形[x,y,幅,高さ]。枠は線幅込みの外周です。
// 0〜5: 窓[60,120,580,700]、帯[60,120,580,70]、内側[80,190,540,610]。
//    入力欄[110,330,480,130]、案内欄[110,560,480,150]。
//    機械全体[1260,320,560,460]、前面[1260,420,500,360]、上面[1260,320,560,100]、
//    側面[1760,320,60,460]、口[1380,355,300,20]、名札[1290,465,440,90]。
//    ランプ[1692,702,36,36]。入力は0〜2が14、3〜5が0。案内欄は0〜4が空です。
// 1〜5: 条件の板[1330,600,320,90]。1だけ条件の枠[1322,592,336,106]。
// 2: 成功の札[710,150,480,260]、okの板[730,220,440,70]、daysの板[730,310,440,70]。
// 3: 入力欄の枠[102,322,496,146]。成功の札は消えています。
// 4〜5: 失敗の札[710,450,480,340]、okの板[730,520,440,70]、messageの板[730,620,440,140]。
// 4: ランプがピンク。5: ランプが灰、案内欄に紫の案内文。
// 5: 案内欄の枠[102,552,496,166]、messageの枠[722,612,456,156]。
// 数字の札は120×80。中心(350,395)→(350,70)→(1530,70)→(1530,405)。
//    入力の見出しの右を抜け、結果の帯の上を通ります。口の中央y=365でクリップします。
//    2・4の文末には口に入りきり、数字の札は見えません。結果のクリップは[700,0,500,960]。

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

// 手本と同じ白い行の板と、項目名はink・値は札の色という組み合わせです。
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
  return (
    <g>
      <rect x={20} y={y} width={440} height={70} rx={16} fill={white} />
      <text
        x={44}
        y={y + 35}
        dominantBaseline="central"
        fontFamily={mono}
        style={monoStyle}
        fontSize={32}
        fill={ink}
        xmlSpace="preserve"
      >
        <tspan textLength={label.length * 19.2} lengthAdjust="spacingAndGlyphs">
          {label}
        </tspan>
        <tspan
          x={44 + (label.length + 1) * 19.2}
          fill={color}
          textLength={value.length * 19.2}
          lengthAdjust="spacingAndGlyphs"
        >
          {value}
        </tspan>
      </text>
    </g>
  );
}

function ResultSlip({
  failure,
  show,
  hide = 0,
  focus = 0,
}: {
  failure: boolean;
  show: number;
  hide?: number;
  focus?: number;
}) {
  const color = failure ? violet : blue;
  const height = failure ? 340 : 260;
  return (
    <g
      opacity={show * (1 - hide)}
      transform={`translate(${1260 - 550 * show} ${failure ? 450 : 150})`}
    >
      <g transform={appear(240, height / 2, show)}>
        <rect width={480} height={height} rx={28} fill={color} />
        <text x={30} y={48} fontSize={36} fill={white}>
          {failure ? "失敗の結果" : "成功の結果"}
        </text>
        <RecordRow y={70} property="ok" value={failure ? "false" : "true"} color={color} />
        {failure ? (
          <g>
            <rect x={20} y={170} width={440} height={140} rx={16} fill={white} />
            <text
              x={44}
              y={207}
              dominantBaseline="central"
              fontFamily={mono}
              style={monoStyle}
              fontSize={32}
              fill={ink}
            >
              message:
            </text>
            <text
              x={44}
              y={264}
              dominantBaseline="central"
              fontFamily={mono}
              style={monoStyle}
              fontSize={32}
              fill={violet}
            >
              {'"日数を確認してください"'}
            </text>
            <Focus x={20} y={170} width={440} height={140} show={focus} />
          </g>
        ) : (
          <RecordRow y={160} property="days" value="14" color={color} />
        )}
      </g>
    </g>
  );
}

function NumberSlip({ value, show, move }: { value: string; show: number; move: number }) {
  const stops = [0, 0.25, 0.7, 1];
  const x = interpolate(move, stops, [350, 350, 1530, 1530], clamp);
  const y = interpolate(move, stops, [395, 70, 70, 405], clamp);
  return (
    <g transform={`translate(${x} ${y})`} opacity={show}>
      <g transform={appear(0, 0, show)}>
        <rect x={-60} y={-40} width={120} height={80} rx={12} fill={lightGrey} />
        <text
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={mono}
          style={monoStyle}
          fontSize={56}
        >
          {value}
        </text>
      </g>
    </g>
  );
}

export default function LoanDaysDesk({ beats }: MotionProps) {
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
  const condition = enter(1);
  const zero = enter(3);
  const message = enter(5);
  const lamp = enter(4, 1.4);
  const lampOff = progress(5, 0, 0.25);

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
        <clipPath id="loan-days-input-path">
          {/* 入力元の列は全高を見せ、機械側だけ口の中央で切ります。 */}
          <path d="M0 0 H1920 V365 H650 V960 H0 Z" />
        </clipPath>
        <clipPath id="loan-days-output">
          <rect x={700} width={500} height={960} />
        </clipPath>
      </defs>
      <g opacity={opening} transform={appear(350, 470, opening)}>
        <rect x={60} y={120} width={580} height={700} rx={24} fill={blue} />
        <circle cx={105} cy={155} r={9} fill={white} />
        <circle cx={140} cy={155} r={9} fill={white} />
        <circle cx={175} cy={155} r={9} fill={white} />
        <rect x={80} y={190} width={540} height={610} rx={12} fill={white} />
        <text x={110} y={275} fontSize={40}>
          貸出日数
        </text>
        <rect x={110} y={330} width={480} height={130} rx={16} fill={lightGrey} />
        <g opacity={1 - progress(3, 0, 0.2)}>
          <text
            x={350}
            y={395}
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily={mono}
            style={monoStyle}
            fontSize={88}
          >
            14
          </text>
        </g>
        <g opacity={zero} transform={appear(350, 395, zero)}>
          <text
            x={350}
            y={395}
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily={mono}
            style={monoStyle}
            fontSize={88}
          >
            0
          </text>
        </g>
        <rect x={110} y={560} width={480} height={150} rx={16} fill={lightGrey} />
        <g opacity={message} transform={appear(350, 635, message)}>
          <text x={134} y={635} dominantBaseline="central" fontSize={36} fill={violet}>
            日数を確認してください
          </text>
        </g>
      </g>
      <g opacity={opening} transform={appear(1540, 550, opening)}>
        <path d="M1260 420 L1320 320 H1820 L1760 420 Z" fill={lightGrey} />
        <path d="M1760 420 L1820 320 V680 L1760 780 Z" fill={sideGrey} />
        <rect x={1260} y={420} width={500} height={360} rx={24} fill={grey} />
        <rect x={1380} y={355} width={300} height={20} rx={10} fill={ink} />
        <rect x={1290} y={465} width={440} height={90} rx={16} fill={white} />
        <text x={1510} y={510} textAnchor="middle" dominantBaseline="central" fontSize={52}>
          貸出受付
        </text>
        <g opacity={condition} transform={appear(1490, 645, condition)}>
          <rect x={1330} y={600} width={320} height={90} rx={16} fill={white} />
          <text x={1490} y={645} textAnchor="middle" dominantBaseline="central" fontSize={44}>
            1日以上
          </text>
        </g>
        <circle cx={1710} cy={720} r={18} fill={sideGrey} />
        <g opacity={lamp * (1 - lampOff)} transform={appear(1710, 720, lamp)}>
          <circle cx={1710} cy={720} r={18} fill={pink} />
        </g>
      </g>
      <Focus x={1330} y={600} width={320} height={90} show={condition} hide={progress(2, 0, 0.2)} />
      <Focus x={110} y={330} width={480} height={130} show={zero} hide={progress(4, 0, 0.2)} />
      <g clipPath="url(#loan-days-input-path)">
        <NumberSlip value="14" show={enter(2)} move={progress(2, 0.2, 1.4)} />
        <NumberSlip value="0" show={enter(4)} move={progress(4, 0.2, 1.4)} />
      </g>
      <g clipPath="url(#loan-days-output)">
        <ResultSlip failure={false} show={progress(2, 1.45, 2.15)} hide={progress(3, 0, 0.25)} />
        <ResultSlip failure show={progress(4, 1.45, 2.15)} focus={message} />
      </g>
      <Focus x={110} y={560} width={480} height={150} show={message} />
    </svg>
  );
}
