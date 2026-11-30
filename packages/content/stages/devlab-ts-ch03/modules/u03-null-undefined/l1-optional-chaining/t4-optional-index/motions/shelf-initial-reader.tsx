// 通常の文だけを数えます。term・dialog の文は共通処理が重ねて表示します。
// 0: 式・棚と空のラベル板・"E-2" のカード・待機中の虫めがねを出す。
// 1: [0] に下線を引き、虫めがねでマス0を読み、Eの写しをラベルへ運ぶ。
// 2: ?. に下線を移し、虫めがねを戻してundefinedのカードと「読まない」を出す。
// 3: 中央にundefinedと?? "-"を順に出し、?? "-"に下線を移して-をラベルへ運ぶ。
// 4: 結果を消して空文字列のカードに替え、[0]に下線を移して空のマス0を読む。
// 5: 中央にundefinedと?? "-"を順に出し、?? "-"に下線を移して-をラベルに残す。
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

function ShelfCodeCard({ kind }: { kind: "code" | "empty" | "missing" }) {
  const missing = kind === "missing";
  return (
    <g>
      <rect x={180} y={300} width={600} height={420} rx={28} fill={missing ? grey : violet} />
      <text x={220} y={360} fontSize={36} fill={missing ? ink : white}>
        棚コード
      </text>
      {missing ? (
        <g>
          <rect x={240} y={440} width={480} height={120} rx={16} fill={white} />
          <Mono x={480} y={520} size={56} fill={violet}>
            undefined
          </Mono>
        </g>
      ) : (
        <g>
          <Mono x={740} y={360} size={40} fill={white} anchor="end">
            {kind === "code" ? '"E-2"' : '""'}
          </Mono>
          {(kind === "code" ? ["E", "-", "2"] : [""]).map((value, index) => (
            <g key={value}>
              <rect
                x={255 + index * 160}
                y={420}
                width={130}
                height={150}
                rx={16}
                fill={kind === "code" ? white : topGrey}
              />
              {value && (
                <Mono x={320 + index * 160} y={525} size={88} fill={violet}>
                  {value}
                </Mono>
              )}
              <Mono x={320 + index * 160} y={640} size={36} fill={white}>
                {String(index)}
              </Mono>
            </g>
          ))}
          {kind === "empty" && (
            <text x={420} y={520} fontSize={40} fill={white}>
              文字なし
            </text>
          )}
        </g>
      )}
    </g>
  );
}

function Shelf() {
  // 8冊を8px間隔で並べ、上段は470、下段は870に底をそろえます。
  const books = [
    { id: "blue-left", height: 110 },
    { id: "violet-left", height: 125 },
    { id: "side-grey-left", height: 95 },
    { id: "top-grey-left", height: 118 },
    { id: "blue-right", height: 90 },
    { id: "violet-right", height: 120 },
    { id: "side-grey-right", height: 105 },
    { id: "top-grey-right", height: 115 },
  ];
  const colors = [blue, violet, sideGrey, topGrey];
  return (
    <g>
      <rect x={1200} y={300} width={520} height={600} rx={20} fill={sideGrey} />
      <rect x={1230} y={330} width={460} height={540} fill={grey} />
      <rect x={1230} y={470} width={460} height={20} fill={sideGrey} />
      <rect x={1230} y={720} width={460} height={20} fill={sideGrey} />
      {[470, 870].map((bottom) => (
        <g key={bottom}>
          {books.map(({ id, height }, index) => (
            <rect
              key={id}
              x={1240 + index * 56}
              y={bottom - height}
              width={48}
              height={height}
              fill={colors[index % colors.length]}
            />
          ))}
        </g>
      ))}
      <rect x={1340} y={500} width={240} height={180} rx={16} fill={white} />
      <text x={1460} y={545} textAnchor="middle" fontSize={30}>
        ラベル
      </text>
    </g>
  );
}

export default function ShelfInitialReader({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  const pace = (index: number) => {
    const beat = beats[index];
    return beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 2.2) : 1;
  };
  const progress = (index: number, start: number, end: number) =>
    interpolate(at(index), [start * pace(index), end * pace(index)], [0, 1], clamp);
  // 登場のspringも文の長さに合わせ、0.4秒相当で必ず止めます。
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
  const codeFade = 1 - progress(2, 0, 0.25);
  const missingEnter = enter(2, 0.3);
  const missingFade = 1 - progress(4, 0, 0.25);
  const emptyEnter = enter(4, 0.3);
  const readCode = progress(1, 0, 0.65);
  const returnReader = progress(2, 0, 0.55);
  const readEmpty = progress(4, 0.75, 1.4);
  const readerPosition = readCode * (1 - returnReader) + readEmpty;
  const readerX = interpolate(readerPosition, [0, 1], [960, 320]);
  const readerY = interpolate(readerPosition, [0, 1], [800, 495]);
  const stoppedEnter = enter(2, 0.75);
  const stoppedFade = 1 - progress(3, 0, 0.2);
  const copyEnter = enter(1, 0.65);
  const copyTravel = progress(1, 0.8, 1.65);
  const labelEFade = 1 - progress(2, 0, 0.25);

  const firstIndexLine = progress(1, 0, 0.3);
  const optionalLine = progress(2, 0.2, 0.5);
  const secondIndexLine = progress(4, 0.2, 0.5);
  const fallbacks = [3, 5].map((index) => ({
    index,
    fade: index === 3 ? 1 - progress(4, 0, 0.25) : 1,
    valueEnter: enter(index, 0.25),
    operatorEnter: enter(index, 0.7),
    line: progress(index, 0.7, 1),
    copyEnter: enter(index, 0.9),
    travel: progress(index, 1.1, 1.9),
  }));

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {/* y=960以降は字幕用。待機中の柄の下端も945px未満です。 */}
      <g opacity={opening} transform={enterAround(960, 140, opening)}>
        <rect x={560} y={80} width={800} height={120} rx={20} fill={grey} />
        <Mono x={607.2} y={160} size={56} width={302.4} anchor="start">
          shelfCode
        </Mono>
        <Mono x={909.6} y={160} size={56} width={67.2} anchor="start" fill={violet}>
          ?.
        </Mono>
        <Mono x={976.8} y={160} size={56} width={100.8} anchor="start" fill={blue}>
          [0]
        </Mono>
        <Mono x={1111.2} y={160} size={56} width={201.6} anchor="start">
          {'?? "-"'}
        </Mono>
        <rect
          x={976.8}
          y={172}
          width={100.8 * firstIndexLine}
          height={6}
          rx={3}
          fill={pink}
          opacity={1 - progress(2, 0, 0.2)}
        />
        <rect
          x={909.6}
          y={172}
          width={67.2 * optionalLine}
          height={6}
          rx={3}
          fill={pink}
          opacity={1 - progress(3, 0.5, 0.7)}
        />
        <rect
          x={976.8}
          y={172}
          width={100.8 * secondIndexLine}
          height={6}
          rx={3}
          fill={pink}
          opacity={1 - progress(5, 0.5, 0.7)}
        />
        {fallbacks.map(({ index, line }) => (
          <rect
            key={index}
            x={1111.2}
            y={172}
            width={201.6 * line}
            height={6}
            rx={3}
            fill={pink}
            opacity={index === 3 ? 1 - progress(4, 0, 0.2) : 1}
          />
        ))}
      </g>

      <g opacity={opening * codeFade} transform={enterAround(480, 510, opening)}>
        <ShelfCodeCard kind="code" />
      </g>
      <g opacity={missingEnter * missingFade} transform={enterAround(480, 510, missingEnter)}>
        <ShelfCodeCard kind="missing" />
      </g>
      <g opacity={emptyEnter} transform={enterAround(480, 510, emptyEnter)}>
        <ShelfCodeCard kind="empty" />
      </g>

      <g opacity={opening} transform={enterAround(1460, 600, opening)}>
        <Shelf />
        {copyTravel === 1 && (
          <g opacity={labelEFade}>
            <Mono x={1460} y={655} size={104}>
              E
            </Mono>
          </g>
        )}
        {fallbacks.map(
          ({ index, travel, fade }) =>
            travel === 1 && (
              <g key={index} opacity={fade}>
                <Mono x={1460} y={655} size={104}>
                  -
                </Mono>
              </g>
            ),
        )}
      </g>

      {fallbacks.map(({ index, fade, valueEnter, operatorEnter }) => (
        <g key={index} opacity={fade}>
          <g opacity={valueEnter} transform={enterAround(960, 420, valueEnter)}>
            <Mono x={960} y={420} size={48} fill={violet}>
              undefined
            </Mono>
          </g>
          <g opacity={operatorEnter} transform={enterAround(960, 490, operatorEnter)}>
            <Mono x={960} y={490} size={44}>
              {'?? "-"'}
            </Mono>
          </g>
        </g>
      ))}
      <g opacity={stoppedEnter * stoppedFade} transform={enterTransform(960, 640, stoppedEnter)}>
        <text textAnchor="middle" fontSize={40} fill={pink}>
          読まない
        </text>
      </g>

      <g opacity={opening} transform={enterTransform(readerX, readerY, opening)}>
        <rect x={90} y={-12} width={60} height={24} rx={12} fill={blue} transform="rotate(45)" />
        <path
          d="M90 0 A90 90 0 1 0 -90 0 A90 90 0 1 0 90 0 Z M70 0 A70 70 0 1 0 -70 0 A70 70 0 1 0 70 0 Z"
          fill={ink}
          fillRule="evenodd"
        />
      </g>

      {/* 写しだけを直線で運び、到着したコマからラベル板の文字に切り替えます。 */}
      {copyTravel < 1 && (
        <g
          opacity={copyEnter * labelEFade}
          transform={enterTransform(
            interpolate(copyTravel, [0, 1], [320, 1460]),
            interpolate(copyTravel, [0, 1], [525, 655]),
            copyEnter,
          )}
        >
          <Mono x={0} y={0} size={interpolate(copyTravel, [0, 1], [88, 104])} fill={violet}>
            E
          </Mono>
        </g>
      )}
      {fallbacks.map(
        ({ index, fade, travel, copyEnter: amount }) =>
          travel < 1 && (
            <g
              key={index}
              opacity={amount * fade}
              transform={enterTransform(
                interpolate(travel, [0, 1], [999.6, 1460]),
                interpolate(travel, [0, 1], [490, 655]),
                amount,
              )}
            >
              <Mono x={0} y={0} size={interpolate(travel, [0, 1], [44, 104])}>
                -
              </Mono>
            </g>
          ),
      )}
    </svg>
  );
}
