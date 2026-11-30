// 文と動きの対応。7文の開始に合わせ、時刻だけで配置・縮尺・不透明度を決めます。
// 0: 「貸出の結果を受け取り、日数を3日延長します。」機械・札・待機中の2枚を出します。
// 1: 「返却待ちの結果には、延長する日数がありません。」紫のmessageの行を囲みます。
// 2: 「最初に ok を確かめ、失敗かどうかを見ます。」行の枠を消し、紫を左口へ入れ、条件を囲みます。
// 3: 「失敗の結果は、return でそのまま返します。」同じ紫を右上へ出し、札を囲み、「そのまま」を出します。
// 4: 「成功の結果は、確認の先へ進みます。」条件と札の枠を消し、青を下ろして左口へ入れ、計算を囲みます。
// 5: 「日数の 7 に 3 を足して、新しい結果を返します。」daysが10の新しい青を右下へ出します。
// 6: 「失敗は先に返したので、ここには成功だけが来ます。」「ここには成功だけ」を出します。
//
// 各beat末尾の主な矩形[x,y,幅,高さ]。枠は線幅を含む外周、文字は配置用の領域です。
// 0〜6: 機械全体[670,50,530,770]。前面[680,100,480,720]、上面[680,50,520,50]、
//    側面[1160,50,40,770]、左口[670,370,20,220]、右上口[1176,120,24,220]、右下口[1176,590,24,220]。
//    条件の板[704,250,432,90]、名前の領域[832,423,176,44]、計算の板[704,560,432,90]。
//    飾りの棒[710,770,200,12]・[710,794,150,12]、出口の札[1240,40,380,70]。
// 0〜1: 青[40,140,560,200]、紫[40,380,560,200]。カード同士は縦に40px離れます。
// 1: messageの枠[52,476,536,92]。カード内の行を囲みます。
// 2: 青は待機、紫は機械内で非表示。条件の枠[696,242,448,106]。
// 3: 青は待機、紫[1240,130,560,200]。条件の枠に加え、出口の枠[1232,32,396,86]。
//    「そのまま」の領域[1650,55,160,40]。出口の枠との間は22px、枠と紫の間は12pxです。
// 4: 待機の青は非表示、紫と「そのまま」は3と同じ。計算の枠[696,552,448,106]。
// 5〜6: 紫・文字・計算の枠は4と同じ。新しい青[1240,600,560,200]。
// 6: 「ここには成功だけ」の領域[760,680,320,40]。計算の枠との間は22pxです。
// 口と板は機械の部品です。外のカードと機械は待機時70px、出口で40px離れます。
// カード全体は左右の外側で切り抜き、さらに入口用・出口用に分けて反対側へのはみ出しを防ぎます。

import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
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
const mono = "JetBrains Mono, Noto Sans JP";
const monoStyle = {
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const translate = (x: number, y: number) => `translate(${x} ${y})`;
const appear = (x: number, y: number, amount: number) =>
  `${translate(x, y)} scale(${0.94 + 0.06 * amount}) ${translate(-x, -y)}`;

// 前の動画と同じ白い角丸の行。36pxの等幅文字を1文字21.6pxに固定します。
// 日本語を含む値は縮めません。messageの値の右端は約497pxで、行の右端540pxまで約43px残ります。
function ResultRow({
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
  const asciiValue = /^[\x20-\x7E]+$/.test(value);
  return (
    <g>
      <rect x={20} y={y} width={520} height={76} rx={14} fill={white} />
      <text
        x={44}
        y={y + 38}
        dominantBaseline="central"
        fontFamily={mono}
        style={monoStyle}
        fontSize={36}
        fill={ink}
        xmlSpace="preserve"
      >
        <tspan textLength={label.length * 21.6} lengthAdjust="spacingAndGlyphs">
          {label}
        </tspan>
        <tspan
          x={44 + (label.length + 1) * 21.6}
          textLength={asciiValue ? value.length * 21.6 : undefined}
          lengthAdjust={asciiValue ? "spacingAndGlyphs" : undefined}
          fill={color}
        >
          {value}
        </tspan>
      </text>
    </g>
  );
}

function ResultCard({ waiting, days = "7" }: { waiting: boolean; days?: "7" | "10" }) {
  const color = waiting ? violet : blue;
  return (
    <g>
      <rect x={0} y={0} width={560} height={200} rx={28} fill={color} />
      <ResultRow y={20} property="ok" value={waiting ? "false" : "true"} color={color} />
      <ResultRow
        y={104}
        property={waiting ? "message" : "days"}
        value={waiting ? '"返却待ちです"' : days}
        color={color}
      />
    </g>
  );
}

// 手本と同じピンクの枠。入るときだけ縮尺を変え、消すときは不透明度だけを下げます。
function Focus({
  x,
  y,
  width,
  height,
  radius,
  show,
  hide = 0,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  radius: number;
  show: number;
  hide?: number;
}) {
  return (
    <g opacity={show * (1 - hide)} transform={appear(x + width / 2, y + height / 2, show)}>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={radius}
        fill="none"
        stroke={pink}
        strokeWidth={4}
      />
    </g>
  );
}

export default function LoanExtendDesk({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  // 手本と同じ2.2秒基準で、短い文でも次の文の前に動きを終えます。
  const pace = (index: number) => {
    const beat = beats[index];
    return beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 2.2) : 1;
  };
  const progress = (index: number, start: number, end: number) =>
    interpolate(at(index), [start * pace(index), end * pace(index)], [0, 1], clamp);
  const enter = (index: number, delay = 0) => progress(index, delay, delay + 0.5);

  const opening = enter(0);
  const messageFocus = enter(1);
  const messageBlur = progress(2, 0, 0.25);
  const violetIn = progress(2, 0.1, 1.0);
  const conditionFocus = enter(2, 0.9);
  const violetOut = progress(3, 0, 0.9);
  const returnFocus = enter(3, 0.8);
  const unchanged = enter(3, 1.0);
  const branchBlur = progress(4, 0, 0.25);
  const blueDown = progress(4, 0, 0.4);
  const blueIn = progress(4, 0.5, 1.4);
  const calculationFocus = enter(4, 1.4);
  const blueOut = progress(5, 0, 0.9);
  const conclusion = enter(6);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {/* y=960より下は字幕用。背景の机・床・壁は描きません。 */}
      <defs>
        <clipPath id="loan-extend-card-path">
          <path d="M0 0 H680 V960 H0 Z M1200 0 H1920 V960 H1200 Z" />
        </clipPath>
        {/* 幅560pxのカードが、幅520pxの機械の反対側へ40pxはみ出すのを防ぎます。 */}
        <clipPath id="loan-extend-input">
          <rect width={680} height={960} />
        </clipPath>
        <clipPath id="loan-extend-output">
          <rect x={1200} width={720} height={960} />
        </clipPath>
      </defs>

      <g opacity={opening} transform={appear(960, 480, opening)}>
        {/* 1-1-2と同じ三面と口。板・名前・棒も単色の面だけで描きます。 */}
        <path d="M680 100 L720 50 H1200 L1160 100 Z" fill={topGrey} />
        <path d="M1160 100 L1200 50 V770 L1160 820 Z" fill={sideGrey} />
        <rect x={680} y={100} width={480} height={720} rx={24} fill={grey} />
        <rect x={670} y={370} width={20} height={220} rx={10} fill={ink} />
        <rect x={1176} y={120} width={24} height={220} rx={10} fill={ink} />
        <rect x={1176} y={590} width={24} height={220} rx={10} fill={ink} />
        <rect x={704} y={250} width={432} height={90} rx={12} fill={white} />
        <text
          x={740}
          y={295}
          dominantBaseline="central"
          fontFamily={mono}
          style={monoStyle}
          fontSize={40}
          textLength={360}
          lengthAdjust="spacingAndGlyphs"
        >
          if (!result.ok)
        </text>
        <text x={920} y={445} textAnchor="middle" dominantBaseline="central" fontSize={44}>
          延長受付
        </text>
        <rect x={704} y={560} width={432} height={90} rx={12} fill={white} />
        <text
          x={740}
          y={605}
          dominantBaseline="central"
          fontFamily={mono}
          style={monoStyle}
          fontSize={40}
          textLength={360}
          lengthAdjust="spacingAndGlyphs"
        >
          result.days + 3
        </text>
        <rect x={710} y={770} width={200} height={12} rx={6} fill={sideGrey} />
        <rect x={710} y={794} width={150} height={12} rx={6} fill={sideGrey} />
        <rect x={1240} y={40} width={380} height={70} rx={14} fill={blue} />
        <text
          x={1274}
          y={75}
          dominantBaseline="central"
          fontFamily={mono}
          style={monoStyle}
          fontSize={40}
          fill={white}
          textLength={312}
          lengthAdjust="spacingAndGlyphs"
        >
          return result
        </text>

        <Focus
          x={698}
          y={244}
          width={444}
          height={102}
          radius={18}
          show={conditionFocus}
          hide={branchBlur}
        />
        <Focus
          x={1234}
          y={34}
          width={392}
          height={82}
          radius={20}
          show={returnFocus}
          hide={branchBlur}
        />
        <Focus x={698} y={554} width={444} height={102} radius={18} show={calculationFocus} />

        <g opacity={unchanged} transform={appear(1730, 75, unchanged)}>
          <text x={1650} y={75} dominantBaseline="central" fontSize={40}>
            そのまま
          </text>
        </g>
        <g opacity={conclusion} transform={appear(920, 700, conclusion)}>
          <text x={920} y={700} textAnchor="middle" dominantBaseline="central" fontSize={40}>
            ここには成功だけ
          </text>
        </g>

        {/* 入るカードはx=680で隠れ、出るカードはx=640から右口へ進みます。 */}
        <g clipPath="url(#loan-extend-card-path)">
          <g clipPath="url(#loan-extend-input)">
            <g transform={translate(40 + 640 * blueIn, 140 + 240 * blueDown)}>
              <ResultCard waiting={false} days="7" />
            </g>
            <g transform={translate(40 + 640 * violetIn, 380)}>
              <ResultCard waiting />
            </g>
            <Focus
              x={54}
              y={478}
              width={532}
              height={88}
              radius={20}
              show={messageFocus}
              hide={messageBlur}
            />
          </g>
          <g clipPath="url(#loan-extend-output)">
            <g opacity={violetOut} transform={translate(640 + 600 * violetOut, 130)}>
              <g transform={appear(280, 100, violetOut)}>
                <ResultCard waiting />
              </g>
            </g>
            <g opacity={blueOut} transform={translate(640 + 600 * blueOut, 600)}>
              <g transform={appear(280, 100, blueOut)}>
                <ResultCard waiting={false} days="10" />
              </g>
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
