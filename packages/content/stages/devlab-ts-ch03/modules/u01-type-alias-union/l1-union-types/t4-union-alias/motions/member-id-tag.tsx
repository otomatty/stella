// 通常の文だけを数えます。term・dialog は共通処理が表示します。
// 0: 受付票・予約票の機械を、左から順に出します。
// 1: 二つの口に書かれた string | number を順に囲みます。
// 2: 枠を消し、上中央に MemberId の定義を出します。
// 3: 左、右の順に、口の型を MemberId に書き換えます。
// 4: 28 と "R-8" を左右から運び、口に差し込んで票を出します。
// 5: 票を残し、上の型の中身を囲み、口の MemberId に下線を引きます。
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
const monoStyle = {
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const enterTransform = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`;

function MemberCard({ value, color }: { value: string; color: string }) {
  return (
    <g>
      <rect x={-130} y={-90} width={260} height={180} rx={24} fill={color} />
      <circle cx={-95} cy={-54} r={12} fill={white} />
      <path d="M-115 -22 A20 20 0 0 1 -75 -22 Z" fill={white} />
      <text x={18} y={-30} textAnchor="middle" fontSize={40} fill={white}>
        会員番号
      </text>
      <text
        y={58}
        textAnchor="middle"
        fontFamily="JetBrains Mono"
        style={monoStyle}
        fontSize={64}
        textLength={value.length * 38.4}
        lengthAdjust="spacingAndGlyphs"
        fill={white}
      >
        {value}
      </text>
    </g>
  );
}

function Receipt({ reservation }: { reservation: boolean }) {
  return (
    <g>
      <path
        d="M-170 -90 H146 L170 -66 V90 L136 80 L102 90 L68 80 L34 90 L0 80 L-34 90 L-68 80 L-102 90 L-136 80 L-170 90 Z"
        fill={grey}
      />
      <path d="M146 -90 V-66 H170 Z" fill={white} />
      <text y={-25} textAnchor="middle" fontSize={40}>
        {reservation ? "予約票" : "受付票"}
      </text>
      <text
        y={45}
        textAnchor="middle"
        fontFamily="JetBrains Mono, Noto Sans JP"
        style={monoStyle}
        fontSize={48}
        textLength={reservation ? 240 : 211.2}
        lengthAdjust="spacingAndGlyphs"
        fill={reservation ? violet : blue}
      >
        {reservation ? "予約: R-8" : "受付: 28"}
      </text>
    </g>
  );
}

function Machine({
  name,
  opening,
  highlight,
  fade,
  alias,
  underline,
  clipId,
}: {
  name: string;
  opening: number;
  highlight: number;
  fade: number;
  alias: number;
  underline: number;
  clipId: string;
}) {
  return (
    <g opacity={opening} transform={`${enterTransform(525, 540, opening)} translate(-525 -540)`}>
      {/* 上面を40px下げ、水平移動中のカード下端340pxとの間を空けます。 */}
      <path d="M150 420 L200 360 H900 L850 420 Z" fill={topGrey} />
      <path d="M850 420 L900 360 V660 L850 720 Z" fill={sideGrey} />
      <rect x={150} y={420} width={700} height={300} rx={24} fill={grey} />
      <rect x={375} y={381} width={300} height={18} rx={9} fill={ink} />
      <rect x={180} y={450} width={640} height={80} rx={14} fill={white} />
      <text
        x={500}
        y={506}
        textAnchor="middle"
        fontFamily="JetBrains Mono"
        style={monoStyle}
        fontSize={48}
        textLength={288}
        lengthAdjust="spacingAndGlyphs"
      >
        {name}
      </text>
      <rect x={180} y={550} width={640} height={72} rx={12} fill={white} />
      {/* 27字×21.6=583.2px。パネルの左右は28.4px。 */}
      <text
        x={208.4}
        y={598}
        fontFamily="JetBrains Mono"
        style={monoStyle}
        fontSize={36}
        textLength={237.6}
        lengthAdjust="spacingAndGlyphs"
      >
        memberCode:
      </text>
      <g opacity={1 - fade}>
        <text y={598} fontFamily="JetBrains Mono" style={monoStyle} fontSize={36}>
          <tspan x={467.6} textLength={129.6} lengthAdjust="spacingAndGlyphs" fill={violet}>
            string
          </tspan>
          <tspan x={618.8} textLength={21.6} lengthAdjust="spacingAndGlyphs">
            |
          </tspan>
          <tspan x={662} textLength={129.6} lengthAdjust="spacingAndGlyphs" fill={blue}>
            number
          </tspan>
        </text>
      </g>
      <defs>
        <clipPath id={clipId}>
          <rect x={467.6} y={560} width={188.8 * alias} height={52} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`} opacity={alias}>
        <text
          x={467.6 + 16 * (1 - alias)}
          y={598}
          fontFamily="JetBrains Mono"
          style={monoStyle}
          fontSize={36}
          textLength={172.8}
          lengthAdjust="spacingAndGlyphs"
          fill={violet}
        >
          MemberId
        </text>
      </g>
      <rect
        x={457.6}
        y={558}
        width={344}
        height={56}
        rx={10}
        fill="none"
        stroke={pink}
        strokeWidth={4}
        opacity={highlight}
      />
      <rect x={467.6} y={607} width={172.8 * underline} height={4} fill={pink} />
      <rect x={345} y={694} width={360} height={16} rx={8} fill={ink} />
    </g>
  );
}

export default function MemberIdTag({ beats }: MotionProps) {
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
  const tag = enter(2, 0.2);
  const final = progress(5, 0.1, 0.6);
  const highlightFade = 1 - progress(2, 0, 0.25);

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
        {/* 左右からの登場もx=40..1880の内側だけ見せます。 */}
        <clipPath id="member-id-tag-input">
          <rect x={40} y={160} width={1840} height={221} />
        </clipPath>
        <clipPath id="member-id-tag-output">
          <rect x={40} y={710} width={1840} height={220} />
        </clipPath>
      </defs>
      {[false, true].map((reservation) => {
        const shift = reservation ? 870 : 0;
        const delay = reservation ? 0.18 : 0;
        const across = progress(4, delay, delay + 0.65);
        const down = progress(4, delay + 0.7, delay + 1.25);
        const print = progress(4, delay + 1.3, delay + 1.95);
        const startX = reservation ? 2120 : -200;
        const targetX = 525 + shift;
        return (
          <g key={reservation ? "reservation" : "desk"}>
            <g transform={`translate(${shift} 0)`}>
              <Machine
                name={reservation ? "holdTicket" : "deskTicket"}
                opening={enter(0, delay)}
                highlight={enter(1, delay) * highlightFade}
                fade={progress(3, delay, delay + 0.25)}
                alias={progress(3, delay + 0.25, delay + 0.85)}
                underline={final}
                clipId={reservation ? "member-id-tag-hold-alias" : "member-id-tag-desk-alias"}
              />
            </g>
            <g clipPath="url(#member-id-tag-input)">
              <g
                transform={`translate(${startX + (targetX - startX) * across} ${250 + 230 * down})`}
              >
                <MemberCard
                  value={reservation ? '"R-8"' : "28"}
                  color={reservation ? violet : blue}
                />
              </g>
            </g>
            <g clipPath="url(#member-id-tag-output)">
              <g transform={`translate(${targetX} ${610 + 215 * print})`}>
                <Receipt reservation={reservation} />
              </g>
            </g>
          </g>
        );
      })}
      <g opacity={tag} transform={`${enterTransform(960, 100, tag)} translate(-960 -100)`}>
        <rect x={540} y={45} width={840} height={110} rx={24} fill={grey} />
        <rect x={550} y={55} width={820} height={90} rx={16} fill={white} />
        {/* 32字×24=768px。板の左右は26px、下端155pxとカード上端160pxも分離。 */}
        <text y={115} fontFamily="JetBrains Mono" style={monoStyle} fontSize={40}>
          <tspan x={576} textLength={96} lengthAdjust="spacingAndGlyphs" fill={blue}>
            type
          </tspan>
          <tspan x={696} textLength={192} lengthAdjust="spacingAndGlyphs" fill={violet}>
            MemberId
          </tspan>
          <tspan x={912} textLength={24} lengthAdjust="spacingAndGlyphs">
            =
          </tspan>
          <tspan x={960} textLength={144} lengthAdjust="spacingAndGlyphs" fill={violet}>
            string
          </tspan>
          <tspan x={1128} textLength={24} lengthAdjust="spacingAndGlyphs">
            |
          </tspan>
          <tspan x={1176} textLength={144} lengthAdjust="spacingAndGlyphs" fill={blue}>
            number
          </tspan>
          <tspan x={1344} textLength={24} lengthAdjust="spacingAndGlyphs">
            ;
          </tspan>
        </text>
        <rect
          x={950}
          y={73.8}
          width={380}
          height={56.4}
          rx={10}
          fill="none"
          stroke={pink}
          strokeWidth={4}
          opacity={final}
        />
      </g>
    </svg>
  );
}
