import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const violet = "#8330C7";
const grey = "#DDDDE2";
const chairGrey = "#B8B8C2";
const white = "#FFFFFF";
const ink = "#0E0E10";
const pink = "#E62F9A";
const mono = "JetBrains Mono";
const monoStyle = {
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const appear = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount}) translate(${-x} ${-y})`;

// 机の天板を上から見た円。半径0.6mを250pxで描き、1mは約416.7pxです。
const cx = 480;
const cy = 370;
const radius = 250;
const rim = 2 * Math.PI * radius; // 約1571px。伸ばしたテープの長さと同じです。
const lineY = 740;
const lineStart = 160;
const diameter = radius * 2;
const pieceY = 780;

// 通常の文だけを数えます。term の文は共通処理が重ねて表示します。
// 0: 丸い閲覧机と椅子を出し、縁に紫のテープを一周貼る。右に「テープの長さは」。
// 1: 中心から右の縁へ半径の線を引き、「半径 0.6 m」を出す。
// 2: 線を左の縁まで伸ばして青の直径にし、「直径 1.2 m」を出す。
// 3: 縁のテープを下の端からはがし、机の下にまっすぐ伸ばす。
// 4: 直径と同じ長さの青い棒を3本並べ、残りの短い桃色の棒と「少し」を出す。
// 5: 右に「およそ 3.14159 倍」を出す。
export default function DeskRimTape({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  // 短い読み上げでも、次の文が始まる前に動きを終えます。
  const pace = (index: number) => {
    const beat = beats[index];
    return beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 2.4) : 1;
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

  const desk = enter(0);
  const tapeOn = progress(0, 0.4, 1.6);
  const question = enter(0, 1.2);
  const radiusLine = progress(1, 0, 0.6);
  const radiusLabel = enter(1, 0.5);
  const diameterLine = progress(2, 0, 0.6);
  const diameterLabel = enter(2, 0.5);
  const unroll = progress(3, 0.2, 2.0);
  const unrollLabel = enter(3, 2.0);
  const pieces = ["1本", "2本", "3本"].map((label, i) => ({
    label,
    i,
    amount: progress(4, 0.2 + 0.45 * i, 0.55 + 0.45 * i),
  }));
  const rest = progress(4, 1.6, 1.9);
  const restLabel = enter(4, 1.9);
  const countLine = enter(4, 2.0);
  const ratioLine = enter(5);

  // テープは縁の下の端 (6時の位置) からはがれ、はがれた分だけ机の下の線が伸びます。
  const ringLength = rim * tapeOn * (1 - unroll);
  const straightLength = rim * unroll;
  const leftEnd = cx - radius * diameterLine;

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {/* y=960 以降は字幕用。床・壁などの背景の面は置きません。 */}
      <g opacity={desk} transform={appear(cx, cy, desk)}>
        {/* 椅子は左と上の2脚。右は説明の文字、下は伸ばしたテープのために空けます。 */}
        <rect x={100} y={305} width={90} height={130} rx={24} fill={chairGrey} />
        <rect x={415} y={20} width={130} height={80} rx={24} fill={chairGrey} />
        <circle cx={cx} cy={cy} r={radius} fill={grey} />
        {/* 机の上の本。半径・直径の線と重ならない左上に置きます。 */}
        <g transform="translate(360 240) rotate(-12)">
          <rect x={-60} y={-40} width={120} height={80} rx={8} fill={blue} />
          <rect x={-4} y={-40} width={8} height={80} fill={white} />
        </g>
      </g>

      {/* 縁に貼ったテープ。6時の位置から時計回りに貼り、同じ位置からはがします。 */}
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill="none"
        stroke={violet}
        strokeWidth={18}
        strokeDasharray={`${ringLength} ${rim}`}
        strokeDashoffset={-(rim - ringLength)}
        transform={`rotate(90 ${cx} ${cy})`}
        opacity={ringLength > 0.5 ? 1 : 0}
      />

      {/* 半径と直径。半径の線は中心から右の縁へ、直径はそのまま左の縁まで伸ばします。 */}
      <g opacity={radiusLine > 0 ? 1 : 0}>
        <rect
          x={cx}
          y={cy - 5}
          width={radius * radiusLine}
          height={10}
          rx={5}
          fill={diameterLine > 0 ? blue : ink}
        />
        <rect
          x={leftEnd}
          y={cy - 5}
          width={cx - leftEnd}
          height={10}
          rx={5}
          fill={blue}
          opacity={diameterLine > 0 ? 1 : 0}
        />
        <circle cx={cx} cy={cy} r={12} fill={ink} />
      </g>
      <g opacity={radiusLabel} transform={appear(580, 320, radiusLabel)}>
        <text x={700} y={334} textAnchor="end" fontSize={44}>
          半径{" "}
          <tspan fontFamily={mono} style={monoStyle}>
            0.6 m
          </tspan>
        </text>
      </g>
      <g opacity={diameterLabel} transform={appear(cx, 420, diameterLabel)}>
        <text x={cx} y={428} textAnchor="middle" fontSize={44} fill={blue}>
          直径{" "}
          <tspan fontFamily={mono} style={monoStyle}>
            1.2 m
          </tspan>
        </text>
      </g>

      {/* 伸ばしたテープ。机の円周と同じ長さで、左端 x=180 から右へ伸びます。 */}
      <rect
        x={lineStart}
        y={lineY - 9}
        width={straightLength}
        height={18}
        rx={9}
        fill={violet}
        opacity={straightLength > 0.5 ? 1 : 0}
      />
      <g opacity={unrollLabel * (1 - countLine)}>
        <text
          x={lineStart + rim / 2}
          y={lineY - 36}
          textAnchor="middle"
          fontSize={44}
          fill={violet}
        >
          縁を一周する長さ
        </text>
      </g>

      {/* 直径と同じ長さの棒を3本。棒の間は白い4pxのすき間で区切ります。 */}
      {pieces.map(({ label, i, amount }) => (
        <g key={label} opacity={amount > 0 ? 1 : 0}>
          <rect
            x={lineStart + diameter * i + 2}
            y={pieceY}
            width={(diameter - 4) * amount}
            height={32}
            rx={8}
            fill={blue}
          />
          <text
            x={lineStart + diameter * i + diameter / 2}
            y={pieceY + 86}
            textAnchor="middle"
            fontSize={44}
            fill={blue}
            opacity={amount}
          >
            {label}
          </text>
        </g>
      ))}
      <rect
        x={lineStart + diameter * 3 + 2}
        y={pieceY}
        width={(rim - diameter * 3 - 2) * rest}
        height={32}
        rx={8}
        fill={pink}
        opacity={rest > 0 ? 1 : 0}
      />
      <g
        opacity={restLabel}
        transform={appear(lineStart + diameter * 3 + 35, pieceY + 72, restLabel)}
      >
        <text
          x={lineStart + diameter * 3 + 35}
          y={pieceY + 86}
          textAnchor="middle"
          fontSize={44}
          fill={pink}
        >
          少し
        </text>
      </g>

      {/* 右の説明。机の右端 x=730 から離し、x=1040..1720 に収めます。 */}
      <g opacity={question} transform={appear(1380, 220, question)}>
        <text x={1380} y={240} textAnchor="middle" fontSize={64}>
          テープの長さは
        </text>
      </g>
      <g opacity={countLine} transform={appear(1380, 380, countLine)}>
        <text x={1380} y={400} textAnchor="middle" fontSize={56}>
          直径の 3本と少し
        </text>
      </g>
      <g opacity={ratioLine} transform={appear(1380, 540, ratioLine)}>
        <rect x={1040} y={470} width={680} height={130} rx={24} fill={grey} />
        <text x={1380} y={556} textAnchor="middle" fontSize={56}>
          およそ{" "}
          <tspan fontFamily={mono} style={monoStyle} fill={violet}>
            3.14159
          </tspan>{" "}
          倍
        </text>
      </g>
    </svg>
  );
}
