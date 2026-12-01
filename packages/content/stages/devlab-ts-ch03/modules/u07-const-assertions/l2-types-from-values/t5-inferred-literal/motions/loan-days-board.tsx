// 0: 日数の掲示板を出し、2つの型の札に number を表示します。
// 1: as const の札と掲示板の左端の錠前を付け、型の札を紫の 7 と 14 に切り替えます。
// 2: 戻り値の型の窓が空の libraryLoanDays の機械を出します。
// 3: 型の札から青い矢印を伸ばし、窓に 7 | 14 を出します。
// 4: 矢印を消し、"long" のカードを差し込んで、右の排出口から 14 の紙を出します。
// 5: 上面のある箱を出し、紙を右へ運んで上部60pxを残して下ろし、札の上に青いチェックを出します。
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const violet = "#8330C7";
const grey = "#DDDDE2";
const topGrey = "#EEEEF1";
const sideGrey = "#B8B8C2";
const ink = "#0E0E10";
const white = "#FFFFFF";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const enterTransform = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`;

function DayRow({
  label,
  value,
  y,
  literal,
}: {
  label: string;
  value: string;
  y: number;
  literal: number;
}) {
  return (
    <g transform={`translate(0 ${y})`}>
      <rect x={210} y={-75} width={540} height={150} rx={16} fill={white} />
      <text
        x={240}
        dominantBaseline="central"
        fontFamily="JetBrains Mono"
        fontSize={44}
        style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
      >
        {label}
      </text>
      <rect x={400} y={-55} width={140} height={110} rx={16} fill={blue} />
      <text
        x={470}
        dominantBaseline="central"
        textAnchor="middle"
        fontFamily="JetBrains Mono"
        fontSize={60}
        fill={white}
        style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
      >
        {value}
      </text>
      {/* number の6文字と左右24px以上の余白を確保します。 */}
      <g opacity={1 - literal}>
        <rect x={558} y={-35} width={180} height={70} rx={12} fill={topGrey} />
        <text
          x={648}
          dominantBaseline="central"
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          fontSize={36}
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          number
        </text>
      </g>
      <g opacity={literal}>
        <rect x={558} y={-35} width={180} height={70} rx={12} fill={violet} />
        <text
          x={648}
          dominantBaseline="central"
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          fontSize={36}
          fill={white}
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          {value}
        </text>
      </g>
    </g>
  );
}

function Receipt({ lower }: { lower: number }) {
  return (
    <g>
      {/* member-ticket-slot の紙と同じ切り口と折れた角を、小さな札にします。 */}
      <path
        d="M-90 -60 H74 L90 -44 V60 L75 50 L60 60 L45 50 L30 60 L15 50 L0 60 L-15 50 L-30 60 L-45 50 L-60 60 L-75 50 L-90 60 Z"
        fill={grey}
      />
      <path d="M74 -60 V-44 H90 Z" fill={white} />
      <text
        y={-30 * lower}
        dominantBaseline="central"
        textAnchor="middle"
        fontFamily="JetBrains Mono"
        fontSize={60}
        fill={violet}
        style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
      >
        14
      </text>
    </g>
  );
}

export default function LoanDaysBoard({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  const pace = (index: number) => {
    const beat = beats[index];
    return beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 2.2) : 1;
  };
  const progress = (index: number, start: number, end: number) =>
    interpolate(at(index), [start * pace(index), end * pace(index)], [0, 1], clamp);
  const enter = (index: number, delay = 0) =>
    at(index) < delay * pace(index)
      ? 0
      : Math.min(
          1,
          spring({
            frame: (at(index) - delay * pace(index)) * fps,
            fps,
            config: { damping: 24, overshootClamping: true },
          }),
        );

  const opening = enter(0);
  const constTag = enter(1);
  const literal = progress(1, 0, 0.55);
  const machine = enter(2);
  const arrows = 1 - progress(4, 0, 0.2);
  const shortArrow = progress(3, 0.05, 0.95);
  const longArrow = progress(3, 0.2, 1.1);
  const union = enter(3, 1.15);
  const card = enter(4, 0.25);
  const cardIn = progress(4, 0.7, 1.25);
  const printed = progress(4, 1.3, 2.05);
  const box = enter(5);
  const carry = progress(5, 0.35, 0.9);
  const lower = progress(5, 0.95, 1.65);
  const accepted = enter(5, 1.75);
  const receiptX = 1440 + 230 * printed + 70 * carry;
  const receiptY = 540 + 100 * lower;

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {/* y=960以降は字幕用。机・壁・影は描きません。 */}
      <defs>
        <clipPath id="loan-days-card-input">
          <rect x={1100} y={40} width={300} height={248} />
        </clipPath>
        {/* 排出口より右だけを見せ、箱に入った紙は前面で隠します。 */}
        <clipPath id="loan-days-receipt-output">
          <rect x={1560} y={40} width={320} height={900} />
        </clipPath>
      </defs>

      <g opacity={opening} transform={`${enterTransform(480, 440, opening)} translate(-480 -440)`}>
        <rect x={180} y={290} width={600} height={370} rx={24} fill={grey} />
        <rect x={180} y={220} width={600} height={70} rx={16} fill={grey} />
        <text
          x={480}
          y={255}
          dominantBaseline="central"
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          fontSize={48}
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          LOAN_DAYS
        </text>
        <DayRow label="short" value="7" y={395} literal={literal} />
        <DayRow label="long" value="14" y={575} literal={literal} />
        <g
          opacity={constTag}
          transform={enterTransform(666, 187.5 - 40 * (1 - constTag), constTag)}
        >
          <rect x={-114} y={-27.5} width={228} height={55} rx={12} fill={violet} />
          <text
            dominantBaseline="central"
            textAnchor="middle"
            fontFamily="JetBrains Mono"
            fontSize={36}
            fill={white}
            style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
          >
            as const
          </text>
        </g>
        <g opacity={constTag} transform={enterTransform(180, 465, constTag)}>
          <path
            d="M-20 -10 V-28 A20 20 0 0 1 20 -28 V-10"
            fill="none"
            stroke={sideGrey}
            strokeWidth={12}
          />
          <rect x={-34} y={-10} width={68} height={60} rx={10} fill={ink} />
          <circle cy={20} r={8} fill={white} />
        </g>
      </g>

      <g
        opacity={machine}
        transform={`${enterTransform(1250, 500, machine)} translate(-1250 -500)`}
      >
        <path d="M1000 330 L1060 250 H1560 L1500 330 Z" fill={topGrey} />
        <path d="M1500 330 L1560 250 V640 L1500 720 Z" fill={sideGrey} />
        <rect x={1000} y={330} width={500} height={390} rx={24} fill={grey} />
        <rect x={1150} y={282} width={200} height={12} rx={6} fill={ink} />
        <rect x={1024} y={356} width={452} height={70} rx={12} fill={white} />
        <text
          x={1250}
          y={391}
          dominantBaseline="central"
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          fontSize={40}
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          libraryLoanDays
        </text>
        <rect x={1024} y={450} width={452} height={150} rx={16} fill={white} />
        <text x={1048} y={492} fontSize={30}>
          戻り値の型
        </text>
        <g opacity={union} transform={enterTransform(1250, 555, union)}>
          <text
            dominantBaseline="central"
            textAnchor="middle"
            fontFamily="JetBrains Mono"
            fontSize={56}
            fill={violet}
            style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
          >
            7 | 14
          </text>
        </g>
        <rect x={1542} y={480} width={18} height={120} rx={9} fill={ink} />
      </g>

      {/* 錠前と機械の名札を避け、間の空白から型の窓へ向かいます。 */}
      <g opacity={arrows}>
        <path
          d="M738 395 C880 395 865 540 1034 540"
          fill="none"
          stroke={blue}
          strokeWidth={6}
          pathLength={1}
          strokeDasharray="1 1"
          strokeDashoffset={1 - shortArrow}
          opacity={shortArrow > 0 ? 1 : 0}
        />
        <path d="M1032 529 L1052 540 L1032 551 Z" fill={blue} opacity={progress(3, 0.95, 1.05)} />
        <path
          d="M738 575 C865 575 880 580 1034 580"
          fill="none"
          stroke={blue}
          strokeWidth={6}
          pathLength={1}
          strokeDasharray="1 1"
          strokeDashoffset={1 - longArrow}
          opacity={longArrow > 0 ? 1 : 0}
        />
        <path d="M1032 569 L1052 580 L1032 591 Z" fill={blue} opacity={progress(3, 1.1, 1.15)} />
      </g>

      <g clipPath="url(#loan-days-card-input)">
        <g opacity={card} transform={enterTransform(1250, 150 + 205 * cardIn, card)}>
          <rect x={-110} y={-55} width={220} height={110} rx={16} fill={violet} />
          <text
            dominantBaseline="central"
            textAnchor="middle"
            fontFamily="JetBrains Mono"
            fontSize={48}
            letterSpacing={-0.2}
            fill={white}
            style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
          >
            {`"long"`}
          </text>
        </g>
      </g>
      {/* 上面 → 札 → 前面の順に重ね、札の上部60pxと数字を残します。 */}
      <g opacity={box} transform={enterTransform(1740, 740, box)}>
        <path d="M-120 -100 L-90 -140 H150 L120 -100 Z" fill={blue} fillOpacity={0.55} />
      </g>
      <g clipPath="url(#loan-days-receipt-output)">
        <g transform={`translate(${receiptX} ${receiptY})`}>
          <Receipt lower={lower} />
        </g>
      </g>
      <g opacity={box} transform={enterTransform(1740, 740, box)}>
        <rect x={-120} y={-100} width={240} height={200} rx={20} fill={blue} />
        <text
          dominantBaseline="central"
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          fontSize={40}
          fill={white}
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          7 | 14
        </text>
      </g>
      <g opacity={accepted} transform={enterTransform(1740, 470, accepted)}>
        <path
          d="M-35 0 L-10 25 L40 -30"
          fill="none"
          stroke={blue}
          strokeWidth={10}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
