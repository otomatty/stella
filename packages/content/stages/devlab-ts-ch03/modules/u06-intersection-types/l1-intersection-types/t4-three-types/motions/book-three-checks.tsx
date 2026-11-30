// 0: 本を出し、少し遅れて三枚の灰色の型の札を上から順に出す。
// 1: Titled を青にし、題名の右外側に青いチェックと title を出す。
// 2: Shelved を紫にし、背のシールの左外側に shelf と紫のチェックを出す。
// 3: Paged を黒にし、240 の札の右外側に黒いチェックと pages を出す。
// 4: 札の間に & を順に出し、三枚を囲む枠と「すべて満たす」を出す。
// 5: ページの札・紐・外側の印を消し、Paged を灰色と ✕ に戻して不成立を示す。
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
const checks = [
  {
    name: "Titled",
    shape: "{ title: string }",
    color: blue,
    y: 230,
    property: "title",
    mark: [910, 326],
    labelOnLeft: false,
  },
  {
    name: "Shelved",
    shape: "{ shelf: string }",
    color: violet,
    y: 410,
    property: "shelf",
    mark: [210, 694],
    labelOnLeft: true,
  },
  {
    name: "Paged",
    shape: "{ pages: number }",
    color: ink,
    y: 590,
    property: "pages",
    mark: [910, 654],
    labelOnLeft: false,
  },
] as const;

export default function BookThreeChecks({ beats }: MotionProps) {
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
  const missing = progress(5, 0, 0.4);
  const enclosure = enter(4, 0.5);
  const rejected = enter(5, 0.4);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {/* 物と文字はy=920以内に収め、y=960以降の字幕領域を空けます。 */}
      <g opacity={opening} transform={`${enterTransform(560, 500, opening)} translate(-560 -500)`}>
        <path d="M288 170 H416 V830 H288 Q260 830 260 802 V198 Q260 170 288 170" fill={violet} />
        <path d="M416 170 H832 Q860 170 860 198 V802 Q860 830 832 830 H416 Z" fill={blue} />
        <text x={638} y={350} textAnchor="middle" fontSize={64} fill={white}>
          海の図鑑
        </text>
        <rect x={280} y={640} width={116} height={108} rx={12} fill={white} />
        <text
          x={338}
          y={706}
          textAnchor="middle"
          fontSize={36}
          fontFamily="JetBrains Mono"
          style={monoStyle}
        >
          A-3
        </text>
        <g opacity={1 - missing}>
          {/* 題名の下から札の上端まで、一本の紐でつなぎます。 */}
          <rect x={736} y={390} width={8} height={218} rx={4} fill={darkGrey} />
          <rect x={650} y={600} width={180} height={170} rx={20} fill={grey} />
          <text
            x={740}
            y={672}
            textAnchor="middle"
            fontSize={48}
            fontFamily="JetBrains Mono"
            style={monoStyle}
          >
            240
          </text>
          <text x={740} y={728} textAnchor="middle" fontSize={28}>
            ページ
          </text>
        </g>
      </g>

      {checks.map((check, index) => {
        const shown = enter(0, 0.2 + index * 0.15);
        const accepted = progress(index + 1, 0, 0.15) * (index === 2 ? 1 - missing : 1);
        const checked = enter(index + 1, 0.15);
        const tick = checked * (index === 2 ? 1 - missing : 1);
        const crossed = index === 2 ? rejected : 0;
        return (
          <g key={check.name}>
            {/* 円と本の間は24px。文字も含めて左端72px、右端1048px以内です。 */}
            <g opacity={tick} transform={enterTransform(check.mark[0], check.mark[1], checked)}>
              <circle r={26} fill={check.color} />
              <path d="M-17 -1 L-9 -9 L-2 -2 L14 -18 L22 -10 L-2 14 Z" fill={white} />
              <text
                x={check.labelOnLeft ? -42 : 42}
                y={11}
                textAnchor={check.labelOnLeft ? "end" : "start"}
                fontFamily="JetBrains Mono"
                style={monoStyle}
                fontSize={32}
                fill={check.color}
              >
                {check.property}
              </text>
            </g>
            <g
              opacity={shown}
              transform={`${enterTransform(1400, check.y + 70, shown)} translate(-300 -70)`}
            >
              <rect width={600} height={140} rx={22} fill={lightGrey} />
              <rect width={600} height={140} rx={22} fill={check.color} opacity={accepted} />
              <g fontFamily="JetBrains Mono" style={monoStyle}>
                <text x={32} y={58} fontSize={48}>
                  {check.name}
                </text>
                <text x={32} y={108} fontSize={32}>
                  {check.shape}
                </text>
                <g fill={white} opacity={accepted}>
                  <text x={32} y={58} fontSize={48}>
                    {check.name}
                  </text>
                  <text x={32} y={108} fontSize={32}>
                    {check.shape}
                  </text>
                </g>
              </g>
              <g opacity={tick} transform={enterTransform(540, 70, tick)}>
                <circle r={30} fill={white} />
                <path d="M-17 -1 L-9 -9 L-2 -2 L14 -18 L22 -10 L-2 14 Z" fill={check.color} />
              </g>
              <g opacity={crossed} transform={enterTransform(540, 70, crossed)}>
                <path
                  d="M-20 -20 L20 20 M20 -20 L-20 20"
                  fill="none"
                  stroke={pink}
                  strokeWidth={8}
                  strokeLinecap="round"
                />
              </g>
            </g>
          </g>
        );
      })}

      {[390, 570].map((y, index) => {
        const shown = enter(4, index * 0.15);
        return (
          <g key={y} opacity={shown} transform={enterTransform(1400, y, shown)}>
            <circle r={20} fill={white} />
            <text
              y={14}
              textAnchor="middle"
              fontFamily="JetBrains Mono"
              style={monoStyle}
              fontSize={40}
            >
              &amp;
            </text>
          </g>
        );
      })}
      <g
        opacity={enclosure}
        transform={`${enterTransform(1400, 480, enclosure)} translate(-1400 -480)`}
      >
        <rect
          x={1072}
          y={202}
          width={656}
          height={556}
          rx={32}
          fill="none"
          stroke={pink}
          strokeWidth={4}
        />
        <text x={1400} y={166} textAnchor="middle" fontSize={44}>
          すべて満たす
        </text>
      </g>
      <g opacity={rejected} transform={enterTransform(560, 910, rejected)}>
        <text textAnchor="middle" fontSize={40}>
          この型の本にならない
        </text>
      </g>
    </svg>
  );
}
