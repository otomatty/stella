// 0: 機械と、左で待つ紫と灰の管理コードのカードをフェードインする。
// 1: 紫の "e-2" を持ち上げて口へ差し込み、toUpperCase() に桃色の下線を引く。
// 2: 下線を残し、排出口から E-2 の棚の札を出す。
// 3: 下線と札を消し、灰の null を口へ差し込んで ?. に下線を引く。
// 4: toUpperCase() を薄くし、右に「呼ばない」と undefined を出す。
// 5: 下線と「呼ばない」を消し、undefined の下に ?? "未登録"、排出口に未登録の札を出す。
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
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

function CodeCard({ hasCode }: { hasCode: boolean }) {
  return (
    <g>
      <rect x={-180} y={-100} width={360} height={200} rx={24} fill={hasCode ? violet : grey} />
      {/* 棚の左右の側板と三枚の横板を、白い面だけで描きます。 */}
      <path
        d="M-156 -76 H-150 V-22 H-156 Z M-108 -76 H-102 V-22 H-108 Z M-150 -76 H-108 V-70 H-150 Z M-150 -52 H-108 V-46 H-150 Z M-150 -28 H-108 V-22 H-150 Z"
        fill={white}
      />
      <text x={-80} y={-34} fontSize={32} fill={hasCode ? white : ink}>
        管理コード
      </text>
      {hasCode ? (
        <text
          y={62}
          textAnchor="middle"
          fontFamily="JetBrains Mono"
          fontSize={72}
          fill={white}
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          {'"e-2"'}
        </text>
      ) : (
        <g>
          <rect x={-140} y={-4} width={280} height={80} rx={12} fill={white} />
          <text
            y={50}
            textAnchor="middle"
            fontFamily="JetBrains Mono"
            fontSize={40}
            fill={violet}
            style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
          >
            null
          </text>
        </g>
      )}
    </g>
  );
}

function Receipt({ value }: { value: "E-2" | "未登録" }) {
  return (
    <g>
      {/* 手本と同じ切り口と折れた角。輪郭や影は付けません。 */}
      <path
        d="M-300 -120 H268 L300 -88 V110 L270 100 L240 110 L210 100 L180 110 L150 100 L120 110 L90 100 L60 110 L30 100 L0 110 L-30 100 L-60 110 L-90 100 L-120 110 L-150 100 L-180 110 L-210 100 L-240 110 L-270 100 L-300 110 Z"
        fill={grey}
      />
      <path d="M268 -120 V-88 H300 Z" fill={white} />
      <text y={-35} textAnchor="middle" fontFamily="Noto Sans JP" fontSize={40} fill={ink}>
        棚の札
      </text>
      <text
        y={38}
        textAnchor="middle"
        fontFamily={value === "未登録" ? "Noto Sans JP" : "JetBrains Mono"}
        fontSize={56}
        fill={ink}
        style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
      >
        {value}
      </text>
    </g>
  );
}

export default function ShelfCodePrinter({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  // 短い読み上げでも、次の文までに差し込みと下線の表示を終えます。
  const pace = (index: number) => {
    const beat = beats[index];
    return beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 2.2) : 1;
  };
  const progress = (index: number, start: number, end: number) =>
    interpolate(at(index), [start * pace(index), end * pace(index)], [0, 1], clamp);

  const opening = progress(0, 0, 0.4);
  const codeLift = progress(1, 0, 0.35);
  const codeApproach = progress(1, 0.35, 0.95);
  const codeIn = progress(1, 0.95, 1.75);
  const methodHighlight = progress(1, 1.75, 2.05) * (1 - progress(3, 0, 0.25));
  const codePrint = progress(2, 0, 0.9);
  const codeReceiptFade = 1 - progress(3, 0, 0.3);
  const nullLift = progress(3, 0.35, 0.8);
  const nullApproach = progress(3, 0.8, 1.35);
  const nullIn = progress(3, 1.4, 2.1);
  const optionalHighlight = progress(3, 2.1, 2.2) * (1 - progress(5, 0, 0.25));
  const skipped = progress(4, 0, 0.3);
  const skipLabel = skipped * (1 - progress(5, 0, 0.25));
  const fallback = progress(5, 0, 0.3);
  const nullPrint = progress(5, 0, 0.9);
  const codeX = interpolate(codeApproach, [0, 1], [320, 930]);
  const codeY = interpolate(codeLift, [0, 1], [275, 165]) + codeIn * 310;
  const nullX = interpolate(nullApproach, [0, 1], [320, 930]);
  // 左で持ち上げてから水平に運び、口へ差し込みます。
  const nullY = interpolate(nullLift, [0, 1], [600, 165]) + nullIn * 310;

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {/* y=960 以降は字幕用。背景の面は置きません。 */}
      <defs>
        <clipPath id="shelf-code-card-path">
          <path d="M0 0 H1920 V345 H540 V960 H0 Z" />
        </clipPath>
        <clipPath id="shelf-code-output">
          <rect x={630} y={743} width={600} height={197} />
        </clipPath>
      </defs>

      <g opacity={opening}>
        <path d="M570 400 L630 300 H1350 L1290 400 Z" fill={topGrey} />
        <path d="M1290 400 L1350 300 V650 L1290 750 Z" fill={sideGrey} />
        <rect x={570} y={400} width={720} height={350} rx={24} fill={grey} />
        <rect x={720} y={335} width={420} height={20} rx={10} fill={ink} />

        {/* 36px の等幅24文字は518.4px。右端1142.4pxで左右24px以上を空けます。 */}
        <rect x={600} y={424} width={660} height={72} rx={12} fill={white} />
        <g fontFamily="JetBrains Mono" fontSize={36} xmlSpace="preserve">
          <text
            x={624}
            y={473}
            textLength={194.4}
            lengthAdjust="spacingAndGlyphs"
            fill={ink}
            style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
          >
            shelfCode
          </text>
          <text
            x={818.4}
            y={473}
            textLength={43.2}
            lengthAdjust="spacingAndGlyphs"
            fill={violet}
            style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
          >
            ?.
          </text>
          <text
            x={861.6}
            y={473}
            textLength={280.8}
            lengthAdjust="spacingAndGlyphs"
            fill={blue}
            opacity={1 - 0.7 * skipped}
            style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
          >
            toUpperCase()
          </text>
        </g>
        <rect x={861.6} y={483} width={280.8 * methodHighlight} height={6} rx={3} fill={pink} />
        <rect x={818.4} y={483} width={43.2 * optionalHighlight} height={6} rx={3} fill={pink} />

        <rect x={600} y={518} width={660} height={80} rx={14} fill={white} />
        <text x={930} y={576} textAnchor="middle" fontFamily="Noto Sans JP" fontSize={48}>
          棚の札
        </text>
        <circle cx={1220} cy={640} r={12} fill={pink} />
        <rect x={630} y={628} width={240} height={12} rx={6} fill={sideGrey} />
        <rect x={630} y={660} width={180} height={12} rx={6} fill={sideGrey} />
        <rect x={605} y={695} width={650} height={42} rx={15} fill={sideGrey} />
        <rect x={615} y={719} width={630} height={24} rx={12} fill={ink} />
        <circle cx={640} cy={731} r={8} fill={grey} />
        <circle cx={1220} cy={731} r={8} fill={grey} />

        {/* 排出口より下だけを見せます。紙の下端は935pxです。 */}
        <g clipPath="url(#shelf-code-output)">
          <g opacity={codeReceiptFade} transform={`translate(930 ${600 + codePrint * 225})`}>
            <Receipt value="E-2" />
          </g>
          <g transform={`translate(930 ${600 + nullPrint * 225})`}>
            <Receipt value="未登録" />
          </g>
        </g>

        <g clipPath="url(#shelf-code-card-path)">
          <g transform={`translate(${codeX} ${codeY})`}>
            <CodeCard hasCode={true} />
          </g>
          <g transform={`translate(${nullX} ${nullY})`}>
            <CodeCard hasCode={false} />
          </g>
        </g>

        <text x={1400} y={473} fontSize={40} fill={violet} opacity={skipLabel}>
          呼ばない
        </text>
        <text
          x={1400}
          y={553}
          fontFamily="JetBrains Mono"
          fontSize={40}
          fill={violet}
          opacity={skipped}
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          undefined
        </text>
        <text
          x={1400}
          y={633}
          fontFamily="JetBrains Mono"
          fontSize={40}
          fill={ink}
          opacity={fallback}
          xmlSpace="preserve"
          style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
        >
          {'?? "'}
          <tspan fontFamily="Noto Sans JP">未登録</tspan>
          {'"'}
        </text>
      </g>
    </svg>
  );
}
