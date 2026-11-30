// 0: 案内板と、錠前の付いたshort 7日・long 14日の二行を出します。
// 1: keyofの札を右から出し、キーの写しを一枚ずつ元の札の真上に出して右へ運びます。
// 2: 二枚の写しに引用符を付け、縦棒と型の帯を出し、keyofの札を消します。
// 3: 型の帯の左上にLoanKindの荷札を付けます。
// 4: longの写しを板の下から左へ回し、longの行を囲んでから右下に14日のカードを出します。
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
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
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const enterTransform = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`;

function DialRow({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <g>
      <rect x={-270} y={-37.5} width={165} height={75} rx={10.5} fill={white} />
      <rect x={-60} y={-52.5} width={180} height={105} rx={13.5} fill={white} />
      <g
        fontFamily="JetBrains Mono, Noto Sans JP"
        textAnchor="middle"
        dominantBaseline="central"
        style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
      >
        <text x={-187.5} fontSize={39}>
          {label}
        </text>
        <text x={30} fontSize={78} fill={color}>
          {value}
        </text>
      </g>
      <text x={157.5} fontSize={39} dominantBaseline="central">
        日
      </text>
      {/* 輪郭線を使わず、見本の錠前の形を単色の面で描きます。 */}
      <g transform="translate(247.5 0) scale(0.75)">
        <path
          d="M-18 -4 V-18 A18 18 0 0 1 18 -18 V-4 H10 V-18 A10 10 0 0 0 -10 -18 V-4 Z"
          fill={ink}
        />
        <rect x={-22} y={-7} width={44} height={36} rx={8} fill={ink} />
      </g>
    </g>
  );
}

function KeyCard({
  label,
  color,
  quoted,
  expand,
}: {
  label: string;
  color: string;
  quoted: boolean;
  expand: number;
}) {
  const width = 165 + 75 * expand;
  return (
    <g>
      <rect
        x={-width / 2}
        y={-37.5 - 10.5 * expand}
        width={width}
        height={75 + 21 * expand}
        rx={10.5 + 7.5 * expand}
        fill={color}
      />
      {/* 引用符を付けた直後も左右24px以上を残し、帯に合わせて文字を大きくします。 */}
      <text
        dominantBaseline="central"
        textAnchor="middle"
        fontFamily="JetBrains Mono"
        fontSize={quoted ? 27 + 17 * expand : 39}
        fill={white}
        style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
      >
        {quoted ? `"${label}"` : label}
      </text>
    </g>
  );
}

export default function LoanKeys({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  const pace = (index: number) => {
    const beat = beats[index];
    return beat ? Math.min(1, Math.max(0.001, beat.end - beat.start) / 2.2) : 1;
  };
  const progress = (index: number, start: number, end: number) =>
    interpolate(at(index), [start * pace(index), end * pace(index)], [0, 1], clamp);
  const enter = (index: number, delay = 0) =>
    at(index) < delay * pace(index)
      ? 0
      : Math.min(
          1,
          spring({
            frame: (at(index) / pace(index) - delay) * fps,
            fps,
            durationInFrames: Math.max(1, Math.round(0.3 * fps)),
            config: { damping: 24, overshootClamping: true },
          }),
        );

  const opening = enter(0);
  const shortRow = enter(0, 0.3);
  const longRow = enter(0, 0.6);
  const operator = enter(1);
  const approach = progress(1, 0, 0.3);
  const operatorFade = 1 - progress(2, 0, 0.3);
  const shortCopy = enter(1, 0.3);
  const longCopy = enter(1, 1.2);
  // 元の札と同じx=412.5でenter。下端216は板の上端240から24px離れています。
  const shortX = 412.5 + 867.5 * progress(1, 0.7, 0.95);
  const shortY = 178.5 + 259.5 * progress(1, 0.95, 1.15);
  const longX = 412.5 + 1207.5 * progress(1, 1.6, 1.85);
  const longY = 178.5 + 259.5 * progress(1, 1.85, 2.05);
  const band = enter(2);
  const expand = progress(2, 0, 0.4);
  const quoted = at(2) >= 0;
  const alias = enter(3);
  const selected = enter(4);
  // y=760..856の通路でenter。帯の下端498から262px、14日のカードの下端678から82px離れています。
  // 台の下端720から40px離れた通路を左へ進み、上がってキーの16px手前へ寄せます。
  const selectedX = 1620 - 1480 * progress(4, 0.45, 1.05) + 54 * progress(4, 1.5, 1.7);
  const selectedY = 808 - 283 * progress(4, 1.05, 1.5);
  const highlight = enter(4, 1.75);
  const result = enter(4, 1.9);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      <g opacity={opening} transform={`${enterTransform(600, 480, opening)} translate(-600 -480)`}>
        {/* loan-dialsの板・脚・台を0.75倍し、左へ寄せます。 */}
        <rect x={300} y={240} width={600} height={375} rx={18} fill={grey} />
        <rect x={360} y={615} width={18} height={82.5} fill={sideGrey} />
        <rect x={822} y={615} width={18} height={82.5} fill={sideGrey} />
        <rect x={270} y={697.5} width={660} height={22.5} rx={10.5} fill={topGrey} />
        <rect x={330} y={256.5} width={540} height={45} rx={10.5} fill={white} />
        <text x={600} y={279} fontSize={33} textAnchor="middle" dominantBaseline="central">
          貸出日数
        </text>
      </g>
      <g opacity={shortRow} transform={enterTransform(600, 397.5, shortRow)}>
        <DialRow label="short" value="7" color={blue} />
      </g>
      <g opacity={longRow} transform={enterTransform(600, 525, longRow)}>
        <DialRow label="long" value="14" color={violet} />
      </g>

      <g
        opacity={operator * operatorFade}
        transform={enterTransform(1050 + 230 * (1 - approach), 277.5, operator)}
      >
        <rect x={-96} y={-36} width={192} height={72} rx={18} fill={violet} />
        <text
          dominantBaseline="central"
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          fontSize={40}
          fill={white}
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          keyof
        </text>
      </g>

      <g opacity={band} transform={enterTransform(1450, 438, band)}>
        <rect x={-330} y={-60} width={660} height={120} rx={24} fill={topGrey} />
        <text
          dominantBaseline="central"
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          fontSize={44}
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          |
        </text>
      </g>

      <g opacity={alias} transform={enterTransform(1262, 324, alias)}>
        {/* Shelvesと同じ穴・角丸・40pxの文字。8文字に合わせて幅だけ284pxにします。 */}
        <rect x={-142} y={-42} width={284} height={84} rx={18} fill={blue} />
        <circle cx={-110} cy={0} r={10} fill={white} />
        <text
          x={-78}
          dominantBaseline="central"
          fontFamily="JetBrains Mono"
          fontSize={40}
          fill={white}
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          LoanKind
        </text>
      </g>
      <g opacity={highlight} transform={enterTransform(607, 525, highlight)}>
        <rect
          x={-281}
          y={-68.5}
          width={562}
          height={137}
          rx={18}
          fill="none"
          stroke={pink}
          strokeWidth={4}
        />
      </g>
      <g opacity={result} transform={enterTransform(1450, 608, result)}>
        <rect x={-140} y={-70} width={280} height={140} rx={24} fill={topGrey} />
        <text
          x={-30}
          dominantBaseline="central"
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          fontSize={88}
          fill={violet}
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          14
        </text>
        <text x={72} dominantBaseline="central" textAnchor="middle" fontSize={40}>
          日
        </text>
      </g>
      <g opacity={shortCopy} transform={enterTransform(shortX, shortY, shortCopy)}>
        <KeyCard label="short" color={blue} quoted={quoted} expand={expand} />
      </g>
      <g opacity={longCopy} transform={enterTransform(longX, longY, longCopy)}>
        <KeyCard label="long" color={violet} quoted={quoted} expand={expand} />
      </g>
      <g opacity={selected} transform={enterTransform(selectedX, selectedY, selected)}>
        <KeyCard label="long" color={violet} quoted={true} expand={1} />
      </g>
    </svg>
  );
}
