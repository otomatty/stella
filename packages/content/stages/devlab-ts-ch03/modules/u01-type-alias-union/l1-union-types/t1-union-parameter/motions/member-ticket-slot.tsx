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

function MemberCard({ value, color }: { value: string; color: string }) {
  return (
    <g>
      <rect x={-180} y={-100} width={360} height={200} rx={24} fill={color} />
      <circle cx={-132} cy={-57} r={16} fill={white} />
      <path d="M-160 -18 A28 28 0 0 1 -104 -18 Z" fill={white} />
      <text x={28} y={-32} textAnchor="middle" fontSize={40} fill={white}>
        会員番号
      </text>
      <text y={62} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={72} fill={white}>
        {value}
      </text>
    </g>
  );
}

function Receipt({ value }: { value: string }) {
  return (
    <g>
      {/* 紙の切り口と折れた角。輪郭や影は付けず、面だけで描きます。 */}
      <path
        d="M-300 -120 H268 L300 -88 V110 L270 100 L240 110 L210 100 L180 110 L150 100 L120 110 L90 100 L60 110 L30 100 L0 110 L-30 100 L-60 110 L-90 100 L-120 110 L-150 100 L-180 110 L-210 100 L-240 110 L-270 100 L-300 110 Z"
        fill={grey}
      />
      <path d="M268 -120 V-88 H300 Z" fill={white} />
      <text y={-35} textAnchor="middle" fontSize={52}>
        受付票
      </text>
      <text
        y={38}
        textAnchor="middle"
        fontFamily="JetBrains Mono, Noto Sans JP"
        fontSize={56}
        fill={violet}
      >
        {`会員番号: ${value}`}
      </text>
    </g>
  );
}

// 通常の文だけを数えます。term・dialog の文は共通処理が重ねて表示します。
// 0: 上面の差し込み口・前面の型注釈・排出口のある機械と、左に二枚の会員カード。
// 1: 青い 28 を口の70px上で止め、右横に✕と「渡せない」を出して24px戻す。
// 2: memberCode: string の右に | number を書き足し、✕ と説明を消す。
// 3: 28 だけを口へ差し込み、下の排出口から会員番号: 28 の受付票を出す。
// 4: 先の受付票を消し、左で待つ紫の "R-8" だけを持ち上げて同じ口へ差し込む。
// 5: 同じ排出口から、会員番号: R-8 の受付票を出す。
// 6: R-8 の受付票を残し、口を囲んで近くに「どちらか一方の値」を出す。
export default function MemberTicketSlot({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  // 短い読み上げでも、次の文が始まる前にカードを通し終えます。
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
  const numberLift = progress(1, 0, 0.35);
  const approach = progress(1, 0.35, 0.95);
  const recoil = progress(1, 1.35, 1.8);
  const rejected = enter(1, 1) * (1 - progress(2, 0, 0.25));
  const union = enter(2);
  const numberIn = progress(3, 0, 0.8);
  const numberPrint = progress(3, 0.9, 1.8);
  const numberReceiptFade = 1 - progress(4, 0, 0.3);
  const stringLift = progress(4, 0.35, 0.8);
  const stringApproach = progress(4, 0.8, 1.35);
  const stringIn = progress(4, 1.4, 2.1);
  const stringPrint = progress(5, 0, 0.9);
  const oneValue = enter(6);
  const numberX = interpolate(approach, [0, 1], [320, 930]);
  const numberY = interpolate(numberLift, [0, 1], [275, 165]) - recoil * 24 + numberIn * 310;
  const stringX = interpolate(stringApproach, [0, 1], [320, 930]);
  // 左で口より上へ持ち上げてから水平に運び、待機中のカードが機械に隠れない経路にします。
  const stringY = interpolate(stringLift, [0, 1], [600, 165]) + stringIn * 310;

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {/* y=960 以降は字幕用。机・床・壁などの背景の面は置きません。 */}
      <defs>
        {/* 待機中のカードは左側、差し込むカードは口より上だけを見せます。 */}
        <clipPath id="member-ticket-card-path">
          <path d="M0 0 H1920 V345 H540 V960 H0 Z" />
        </clipPath>
        <clipPath id="member-ticket-output">
          <rect x={630} y={743} width={600} height={197} />
        </clipPath>
        <clipPath id="member-ticket-union">
          <rect x={1034} y={430} width={207 * union} height={60} />
        </clipPath>
      </defs>

      <g opacity={opening} transform={`${enterTransform(960, 500, opening)} translate(-960 -500)`}>
        {/* 全体はx=570..1350、中心960、幅780px。上面・前面・側面を単色の三面で分けます。 */}
        <path d="M570 400 L630 300 H1350 L1290 400 Z" fill={topGrey} />
        <path d="M1290 400 L1350 300 V650 L1290 750 Z" fill={sideGrey} />
        <rect x={570} y={400} width={720} height={350} rx={24} fill={grey} />
        <rect x={720} y={335} width={420} height={20} rx={10} fill={ink} />

        {/* 前面の左右に30pxの余白。文字は40px、1字23px幅で空白も座標に確保します。 */}
        <rect x={600} y={424} width={660} height={72} rx={12} fill={white} />
        <g fontFamily="JetBrains Mono" fontSize={40} xmlSpace="preserve">
          <text x={620} y={473} textLength={253} lengthAdjust="spacingAndGlyphs">
            memberCode:
          </text>
          <text x={896} y={473} textLength={138} lengthAdjust="spacingAndGlyphs" fill={violet}>
            string
          </text>
          <g clipPath="url(#member-ticket-union)" opacity={union}>
            <g transform={`translate(${16 * (1 - union)} 0)`}>
              <text x={1057} y={473} fill={ink}>
                |
              </text>
              <text x={1103} y={473} textLength={138} lengthAdjust="spacingAndGlyphs" fill={blue}>
                number
              </text>
            </g>
          </g>
        </g>

        {/* 前面上部の名札帯と、用紙を送り出すローラー・排出口。 */}
        <rect x={600} y={518} width={660} height={80} rx={14} fill={white} />
        <text x={930} y={576} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={56}>
          memberTicket
        </text>
        <circle cx={1220} cy={640} r={12} fill={pink} />
        <rect x={630} y={628} width={240} height={12} rx={6} fill={sideGrey} />
        <rect x={630} y={660} width={180} height={12} rx={6} fill={sideGrey} />
        <rect x={605} y={695} width={650} height={42} rx={15} fill={sideGrey} />
        <rect x={615} y={719} width={630} height={24} rx={12} fill={ink} />
        <circle cx={640} cy={731} r={8} fill={grey} />
        <circle cx={1220} cy={731} r={8} fill={grey} />

        {/* 排出口より下だけを見せます。最大の紙の下端は935pxです。 */}
        <g clipPath="url(#member-ticket-output)">
          <g opacity={numberReceiptFade} transform={`translate(930 ${600 + numberPrint * 225})`}>
            <Receipt value="28" />
          </g>
          <g transform={`translate(930 ${600 + stringPrint * 225})`}>
            <Receipt value="R-8" />
          </g>
        </g>

        <g clipPath="url(#member-ticket-card-path)">
          <g transform={`translate(${numberX} ${numberY})`}>
            <MemberCard value="28" color={blue} />
          </g>
          <g transform={`translate(${stringX} ${stringY})`}>
            <MemberCard value={'"R-8"'} color={violet} />
          </g>
        </g>

        <g opacity={rejected} transform={enterTransform(1240, 150, rejected)}>
          <path d="M-30 -30 L30 30 M30 -30 L-30 30" fill="none" stroke={pink} strokeWidth={8} />
          <text y={88} textAnchor="middle" fontSize={40}>
            渡せない
          </text>
        </g>
        <g opacity={oneValue}>
          <rect
            x={710}
            y={325}
            width={440}
            height={40}
            rx={16}
            fill="none"
            stroke={pink}
            strokeWidth={4}
          />
          <g transform={enterTransform(930, 265, oneValue)}>
            <text textAnchor="middle" fontSize={44}>
              どちらか一方の値
            </text>
          </g>
        </g>
      </g>
    </svg>
  );
}
