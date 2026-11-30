// 0: 二冊の本を載せた台車を出し、少し遅れて空の二行を持つ案内板を出す。
// 1: 札の (Titled & Shelved) を囲み、各本の題名の下に title、シールの横に shelf を出す。
// 2: 札の枠を消し、一冊目を80px持ち上げ、一行目に題名と棚を出してから戻す。
// 3: 二冊目を80px持ち上げ、二行目に題名と棚を出してから戻す。
// 4: 左から三冊目を運び、台車の44px手前で止めて24px戻す。✕・足せない・readonlyの枠を出す。
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const violet = "#8330C7";
const grey = "#DDDDE2";
const lightGrey = "#EEEEF1";
const darkGrey = "#B8B8C2";
const ink = "#0E0E10";
const white = "#FFFFFF";
const pink = "#E62F9A";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const monoStyle = { fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' };
const enterTransform = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`;

function Book({
  title,
  shelf,
  cover,
  spine,
  titleColor = white,
  properties = 0,
}: {
  title: string;
  shelf: string;
  cover: string;
  spine: string;
  titleColor?: string;
  properties?: number;
}) {
  return (
    <g>
      <path d="M14 0 H104 V340 H14 Q0 340 0 326 V14 Q0 0 14 0" fill={spine} />
      <path d="M104 0 H266 Q280 0 280 14 V326 Q280 340 266 340 H104 Z" fill={cover} />
      <text x={192} y={98} textAnchor="middle" fontSize={32} fill={titleColor}>
        {title}
      </text>
      {/* シールの文字幅は39.6px。左右に24px以上の余白を取ります。 */}
      <rect x={8} y={242} width={88} height={56} rx={6} fill={white} />
      <text
        x={52}
        y={278}
        textAnchor="middle"
        fontSize={22}
        fontFamily="JetBrains Mono"
        style={monoStyle}
      >
        {shelf}
      </text>
      <g
        fontFamily="JetBrains Mono"
        style={monoStyle}
        fontSize={28}
        fill={white}
        opacity={properties}
      >
        <g transform={enterTransform(192, 144, properties)}>
          <text textAnchor="middle">title</text>
        </g>
        <g transform={enterTransform(168, 278, properties)}>
          <text textAnchor="middle">shelf</text>
        </g>
      </g>
    </g>
  );
}

export default function BookCartLines({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  // 設計上の1.2秒を文の長さの90%以内へ収め、次の文まで余白を残します。
  const pace = (index: number) => {
    const beat = beats[index];
    if (!beat) return 1;
    const end = Math.min(beat.end, beats[index + 1]?.start ?? beat.end);
    return Math.min(1, (Math.max(0.001, end - beat.start) * 0.9) / 1.2);
  };
  const progress = (index: number, start: number, end: number) =>
    interpolate(at(index), [start * pace(index), end * pace(index)], [0, 1], clamp);
  const enter = (index: number, delay = 0) => {
    const elapsed = at(index) / pace(index) - delay;
    if (elapsed <= 0) return 0;
    if (elapsed >= 0.35) return 1;
    return Math.min(
      1,
      spring({
        frame: elapsed * fps,
        fps,
        durationInFrames: Math.max(1, Math.round(0.35 * fps)),
        config: { damping: 24, overshootClamping: true },
      }),
    );
  };

  const opening = enter(0);
  const board = enter(0, 0.2);
  const enclosure = enter(1) * (1 - progress(2, 0, 0.15));
  const properties = enter(1, 0.4);
  const lift = (index: number) => -80 * (progress(index, 0.15, 0.35) - progress(index, 0.8, 1.15));
  const incoming = enter(4);
  const incomingX = -280 + 364 * progress(4, 0, 0.5) - 24 * progress(4, 0.5, 0.7);
  const rejected = enter(4, 0.7);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white, overflow: "hidden" }}
    >
      {/* 台車はx=408..1128。案内板との間は42px、車輪の下端はy=916です。 */}
      <g opacity={opening} transform={`${enterTransform(768, 600, opening)} translate(-768 -600)`}>
        <rect x={408} y={628} width={16} height={248} fill={darkGrey} />
        <rect x={1112} y={628} width={16} height={248} fill={darkGrey} />
        <rect x={408} y={600} width={720} height={28} rx={14} fill={darkGrey} />
        <rect x={424} y={818} width={688} height={28} rx={8} fill={grey} />
        <circle cx={428} cy={896} r={20} />
        <circle cx={1108} cy={896} r={20} />

        <g transform={`translate(458 ${260 + lift(2)})`}>
          <Book title="海の図鑑" shelf="A-3" cover={blue} spine={violet} properties={properties} />
        </g>
        <g transform={`translate(798 ${260 + lift(3)})`}>
          <Book title="星の図鑑" shelf="A-4" cover={violet} spine={blue} properties={properties} />
        </g>

        {/* 29字×21.6px。札の左右に24px以上、脚との間にも隙間を残します。 */}
        <rect x={428} y={672} width={680} height={104} rx={16} fill={lightGrey} />
        <text x={456} y={736} fontSize={36} fontFamily="JetBrains Mono" style={monoStyle}>
          readonly (Titled &amp; Shelved)[]
        </text>
        <g
          opacity={enclosure}
          transform={`${enterTransform(844.8, 724, enclosure)} translate(-844.8 -724)`}
        >
          <rect
            x={642.4}
            y={692}
            width={404.8}
            height={64}
            rx={10}
            fill="none"
            stroke={pink}
            strokeWidth={4}
          />
        </g>
        <g
          opacity={rejected}
          transform={`${enterTransform(542.4, 724, rejected)} translate(-542.4 -724)`}
        >
          <rect
            x={448}
            y={692}
            width={188.8}
            height={64}
            rx={10}
            fill="none"
            stroke={pink}
            strokeWidth={4}
          />
        </g>
      </g>

      <g opacity={board} transform={`${enterTransform(1515, 475, board)} translate(-1515 -475)`}>
        <rect x={1170} y={230} width={690} height={490} rx={24} fill={grey} />
        <text x={1200} y={308} fontSize={44}>
          案内文
        </text>
        {[
          { title: "海の図鑑", shelf: "A-3" },
          { title: "星の図鑑", shelf: "A-4" },
        ].map((book, index) => {
          const y = 354 + index * 158;
          const line = enter(index + 2, 0.4);
          return (
            <g key={book.shelf}>
              <rect x={1200} y={y} width={630} height={100} rx={14} fill={white} />
              <g
                opacity={line}
                transform={`${enterTransform(1515, y + 50, line)} translate(-1515 ${-y - 50})`}
              >
                <text x={1232} y={y + 66} fontSize={44}>
                  {book.title}
                  <tspan fontFamily="JetBrains Mono" style={monoStyle}>
                    {` / ${book.shelf}`}
                  </tspan>
                </text>
              </g>
            </g>
          );
        })}
      </g>

      {/* 最接近時はx=84..364で台車まで44px。24px戻り、x=60..340で止まります。 */}
      <g opacity={incoming} transform={enterTransform(incomingX, 260, incoming)}>
        <Book title="空の図鑑" shelf="A-5" cover={grey} spine={darkGrey} titleColor={ink} />
      </g>
      {/* 本の中央x=200に合わせ、✕の線の上端もy=96に収めます。 */}
      <g opacity={rejected} transform={enterTransform(200, 124, rejected)}>
        <path
          d="M-24 -24 L24 24 M24 -24 L-24 24"
          fill="none"
          stroke={pink}
          strokeWidth={8}
          strokeLinecap="round"
        />
        <text y={84} textAnchor="middle" fontSize={40}>
          足せない
        </text>
      </g>
    </svg>
  );
}
