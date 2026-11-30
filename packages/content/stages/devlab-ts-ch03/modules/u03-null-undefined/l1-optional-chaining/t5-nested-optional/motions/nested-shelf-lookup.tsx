// 通常の文だけを数えます。term・dialog の文は共通処理が重ねて表示します。
// 0: 式と空の表示板を出し、本の外側 → shelf → name の札の順に出す。
// 1: book → .shelf → name の下線と枠を進め、図鑑の写しを表示板へ運ぶ。
// 2: 下線・枠・表示板の文字を消し、棚の無い本へ入れ替える。
// 3: ?. に下線と棚の空きに枠を出し、「読まない」を示して name を薄くする。
// 4: 「読まない」と枠を消し、?? "未配架" に下線を移して未配架を表示板へ運ぶ。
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
const enterAround = (x: number, y: number, amount: number) =>
  `${enterTransform(x, y, amount)} translate(${-x} ${-y})`;

function Mono({
  x,
  y,
  size,
  children,
  fill = ink,
  anchor = "middle",
  width,
}: {
  x: number;
  y: number;
  size: number;
  children: string;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  width?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      fontFamily="JetBrains Mono"
      fontSize={size}
      textAnchor={anchor}
      fill={fill}
      textLength={width ?? children.length * size * 0.6}
      lengthAdjust="spacingAndGlyphs"
      xmlSpace="preserve"
      style={{
        fontVariantLigatures: "none",
        fontFeatureSettings: '"liga" 0, "calt" 0',
      }}
    >
      {children}
    </text>
  );
}

function Book({
  missing = false,
  shelfEnter = 1,
  nameEnter = 1,
  stopped = 0,
}: {
  missing?: boolean;
  shelfEnter?: number;
  nameEnter?: number;
  stopped?: number;
}) {
  return (
    <g>
      <rect x={200} y={300} width={660} height={560} rx={28} fill={blue} />
      <Mono x={240} y={360} size={44} fill={white} anchor="start">
        book
      </Mono>
      <rect x={760} y={322} width={60} height={64} rx={6} fill={white} />
      <rect x={772} y={322} width={8} height={64} fill={blue} />
      <g opacity={shelfEnter} transform={enterAround(530, 610, shelfEnter)}>
        <rect x={260} y={420} width={540} height={380} rx={24} fill={missing ? topGrey : violet} />
        <Mono x={300} y={475} size={40} fill={missing ? ink : white} anchor="start">
          shelf
        </Mono>
        {missing ? (
          <g>
            <Mono x={530} y={610} size={48} fill={violet}>
              undefined
            </Mono>
            <text x={530} y={700} textAnchor="middle" fontSize={40} fill={pink} opacity={stopped}>
              読まない
            </text>
          </g>
        ) : (
          <g opacity={nameEnter} transform={enterAround(530, 640, nameEnter)}>
            <rect x={320} y={530} width={420} height={220} rx={18} fill={white} />
            <Mono x={350} y={585} size={36} anchor="start">
              name
            </Mono>
            <text x={530} y={705} textAnchor="middle" fontSize={76} fill={violet}>
              図鑑
            </text>
          </g>
        )}
      </g>
    </g>
  );
}

export default function NestedShelfLookup({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  const pace = (index: number) => {
    const beat = beats[index];
    return beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 2.2) : 1;
  };
  const progress = (index: number, start: number, end: number) =>
    interpolate(at(index), [start * pace(index), end * pace(index)], [0, 1], clamp);
  // 登場の spring も文の長さに合わせ、0.4秒相当で必ず止めます。
  const enter = (index: number, delay = 0) =>
    at(index) < delay * pace(index)
      ? 0
      : spring({
          frame: (at(index) / pace(index) - delay) * fps,
          fps,
          durationInFrames: Math.max(1, Math.round(0.4 * fps)),
          config: { damping: 24, overshootClamping: true },
        });

  const opening = enter(0);
  const shelfEnter = enter(0, 0.25);
  const nameEnter = enter(0, 0.5);
  const firstFade = 1 - progress(2, 0, 0.25);
  const missingEnter = enter(2, 0.3);
  const bookMark = progress(1, 0, 0.2) * (1 - progress(1, 0.4, 0.5)) * firstFade;
  const shelfMark = progress(1, 0.5, 0.7) * (1 - progress(1, 0.9, 1)) * firstFade;
  const nameMark = progress(1, 1, 1.2) * firstFade;
  const optionalMark = progress(3, 0, 0.3) * (1 - progress(4, 0, 0.25));
  const stopped = enter(3, 0.3) * (1 - progress(4, 0, 0.25));
  const nameOpacity = 1 - 0.7 * progress(3, 0, 0.3);
  const fallbackLine = progress(4, 0.3, 0.6);
  const copies = [
    {
      value: "図鑑",
      amount: enter(1, 1.2),
      travel: progress(1, 1.35, 2.05),
      fade: firstFade,
      x: 530,
      y: 705,
      size: 76,
      fill: violet,
    },
    {
      value: "未配架",
      amount: enter(4, 0.65),
      travel: progress(4, 0.8, 1.8),
      fade: 1,
      x: 1272,
      y: 158,
      size: 52,
      fill: ink,
    },
  ];

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {/* y=960 以降は字幕用。表示板の台も y=884 までに収めます。 */}
      <g opacity={opening} transform={enterAround(960, 140, opening)}>
        <rect x={480} y={80} width={960} height={120} rx={20} fill={grey} />
        <Mono x={538.8} y={158} size={52} width={124.8} anchor="start">
          book
        </Mono>
        <Mono x={663.6} y={158} size={52} width={187.2} anchor="start" fill={blue}>
          .shelf
        </Mono>
        <Mono x={850.8} y={158} size={52} width={62.4} anchor="start" fill={violet}>
          ?.
        </Mono>
        <g opacity={nameOpacity}>
          <Mono x={913.2} y={158} size={52} width={124.8} anchor="start">
            name
          </Mono>
        </g>
        <Mono x={1069.2} y={158} size={52} width={124.8} anchor="start">
          {'?? "'}
        </Mono>
        <text x={1194} y={158} fontSize={52} textLength={156} lengthAdjust="spacingAndGlyphs">
          未配架
        </text>
        <Mono x={1350} y={158} size={52} width={31.2} anchor="start">
          {'"'}
        </Mono>
        {[
          {
            x: 538.8,
            width: 124.8,
            line: progress(1, 0, 0.2),
            opacity: (1 - progress(1, 0.4, 0.5)) * firstFade,
          },
          {
            x: 663.6,
            width: 187.2,
            line: progress(1, 0.5, 0.7),
            opacity: (1 - progress(1, 0.9, 1)) * firstFade,
          },
          { x: 913.2, width: 124.8, line: progress(1, 1, 1.2), opacity: firstFade },
          { x: 850.8, width: 62.4, line: progress(3, 0, 0.3), opacity: 1 - progress(4, 0, 0.25) },
          { x: 1069.2, width: 312, line: fallbackLine, opacity: 1 },
        ].map(({ x, width, line, opacity }) => (
          <rect
            key={x}
            x={x}
            y={172}
            width={width * line}
            height={6}
            rx={3}
            fill={pink}
            opacity={opacity}
          />
        ))}
      </g>

      {/* 入れ替え前の本が消えてから、同じ位置に次の本を出します。 */}
      <g opacity={opening * firstFade} transform={enterAround(530, 580, opening)}>
        <Book shelfEnter={shelfEnter} nameEnter={nameEnter} />
      </g>
      <g opacity={missingEnter} transform={enterAround(530, 580, missingEnter)}>
        <Book missing stopped={stopped} />
      </g>
      {[
        { id: "book", x: 200, y: 300, width: 660, height: 560, rx: 28, opacity: bookMark },
        { id: "shelf", x: 260, y: 420, width: 540, height: 380, rx: 24, opacity: shelfMark },
        { id: "name", x: 320, y: 530, width: 420, height: 220, rx: 18, opacity: nameMark },
        { id: "optional", x: 260, y: 420, width: 540, height: 380, rx: 24, opacity: optionalMark },
      ].map(({ id, ...mark }) => (
        <rect key={id} {...mark} fill="none" stroke={pink} strokeWidth={6} />
      ))}

      <g opacity={opening} transform={enterAround(1510, 652, opening)}>
        <rect x={1495} y={620} width={30} height={240} fill={sideGrey} />
        <rect x={1420} y={860} width={180} height={24} rx={12} fill={sideGrey} />
        <rect x={1260} y={420} width={500} height={200} rx={20} fill={violet} />
        <text x={1300} y={470} fontSize={32} fill={white}>
          棚
        </text>
        {copies.map(
          ({ value, travel, fade }) =>
            travel === 1 && (
              <text
                key={value}
                x={1510}
                y={585}
                textAnchor="middle"
                fontSize={80}
                fill={white}
                opacity={fade}
              >
                {value}
              </text>
            ),
        )}
      </g>

      {/* 写しは直線で運び、到着したコマから表示板の文字に切り替えます。 */}
      {copies.map(
        ({ value, amount, travel, fade, x, y, size, fill }) =>
          travel < 1 && (
            <g
              key={value}
              opacity={amount * fade}
              transform={enterTransform(
                interpolate(travel, [0, 1], [x, 1510]),
                interpolate(travel, [0, 1], [y, 585]),
                amount,
              )}
            >
              <text
                textAnchor="middle"
                fontSize={interpolate(travel, [0, 1], [size, 80])}
                fill={travel >= 0.9 ? white : fill}
              >
                {value}
              </text>
            </g>
          ),
      )}
    </svg>
  );
}
