// 文と動きの対応。8文の開始に合わせ、時刻だけで配置・縮尺・不透明度を決めます。
// 0: 「読書会のために、10日以上の貸出が必要です。」帯・物差し・空の箱・待機中の2枚を出します。
// 1: 「左側で、まず ok が true かを確かめます。」青を確かめる位置へ動かし、左の板とokの行を囲みます。
// 2: 「true なので、右側の比較へ進みます。」左とokの枠を消し、右とdaysを囲み、棒を伸ばして札を出します。
// 3: 「7日は10日より短いので、結果は true です。」返す値の箱に青いtrueを出します。
// 4: 「失敗の結果では、左側が false になります。」青・棒・札・true・右とdaysの枠を消します。
//    紫を確かめる位置へ動かし、左の板と紫のokの行を囲みます。
// 5: 「左側が false なら、右側は評価しません。」右の部分の不透明度を0.3に下げます。
// 6: 「そのまま false を返すので、days は読みません。」返す値の箱に紫のfalseを出します。
// 7: 「右側に来るのは、ok が true の結果だけです。」左とokの枠を消し、右の部分を元に戻します。
//    右の板を囲み、「ここに来るのは成功だけ」を出します。
//
// 各beat末尾の主な矩形[x,y,幅,高さ]。枠は線幅を含む外周、文字は配置用の領域です。
// 0〜7: 帯[360,60,1200,130]、左の板[390,85,400,80]、右の板[910,85,620,80]。
//    &&の領域[816.4,97,67.2,56]。左右の板からそれぞれ26.4px離れます。
//    物差し[940,330,580,60]、目盛りは各日[958+45d,330,4,16]、必要な日数の線[1407,300,6,110]。
//    minDaysの領域[1291.2,252,237.6,36]、数字0・5・10は[950.4,414,19.2,32]・
//    [1175.4,414,19.2,32]・[1390.8,414,38.4,32]。線の下端と数字の間は4pxです。
//    返す値の箱[1040,600,480,170]、見出しの領域[1070,627,108,36]。
// 0: 青[40,510,560,200]、紫[40,740,560,200]。カード同士は縦に30px離れます。
// 1: 青[310,250,560,200]、紫は待機。左の枠[382,77,416,96]、青のokの枠[322,262,536,92]。
// 2〜3: カードは1と同じ。左とokの枠は非表示。右の枠[902,77,636,96]、daysの枠[322,346,536,92]。
//    棒[960,345,315,30]、札の領域[1041.4,467,151.2,36]。棒の右端と必要な日数の線は132px離れます。
// 3: trueの領域[1193.6,679,172.8,72]。見出しの下端と値の間は16pxです。
// 4〜6: 青・棒・札・true・右とdaysの枠は非表示。紫[310,250,560,200]。
//    左の枠[382,77,416,96]、紫のokの枠[322,262,536,92]。5〜6は右の部分だけ不透明度0.3です。
// 6〜7: falseの領域[1172,679,216,72]。
// 7: 紫は4と同じ。左とokの枠は非表示。右の枠[902,77,636,96]、最後の札の領域[1000,10,440,40]。
//    右の部分は不透明度1に戻り、棒は非表示のままです。最後の札と帯は縦に10px離れます。
// 板は帯、目盛り・線・棒は物差し、行と枠はカードの部品です。確かめるカードと物差しは横に70px離れます。
// 紫が動く前に青を消します。カードの移動中も帯・物差し・返す値の箱には重なりません。最下端はy=940です。

import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const violet = "#8330C7";
const grey = "#DDDDE2";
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

function ResultCard({
  waiting,
  days = "7",
  okFocus = 0,
  detailFocus = 0,
  okBlur = 0,
  detailBlur = 0,
}: {
  waiting: boolean;
  days?: "7" | "10";
  okFocus?: number;
  detailFocus?: number;
  okBlur?: number;
  detailBlur?: number;
}) {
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
      <Focus x={14} y={14} width={532} height={88} radius={20} show={okFocus} hide={okBlur} />
      <Focus
        x={14}
        y={98}
        width={532}
        height={88}
        radius={20}
        show={detailFocus}
        hide={detailBlur}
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

export default function LoanDaysGauge({ beats }: MotionProps) {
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
  const blueMove = progress(1, 0, 0.8);
  const leftSuccessFocus = enter(1, 0.8);
  const blueOkFocus = enter(1, 0.9);
  const successBlur = progress(2, 0, 0.25);
  const comparisonFocus = enter(2, 0.2);
  const daysGrow = progress(2, 0.5, 1.5);
  const daysLabel = enter(2, 1.3);
  const trueValue = enter(3, 0.6);
  const blueHide = progress(4, 0, 0.3);
  const violetMove = progress(4, 0.3, 1.1);
  const leftFailureFocus = enter(4, 1.1);
  const violetOkFocus = enter(4, 1.2);
  const rightDim = progress(5, 0, 0.5);
  const falseValue = enter(6);
  const failureBlur = progress(7, 0, 0.25);
  const rightRestore = progress(7, 0, 0.4);
  const finalRightFocus = enter(7, 0.2);
  const conclusion = enter(7, 0.3);
  const rightOpacity = 1 - 0.7 * rightDim * (1 - rightRestore);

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
      <g opacity={opening} transform={appear(960, 480, opening)}>
        <rect x={360} y={60} width={1200} height={130} rx={24} fill={grey} />
        <rect x={390} y={85} width={400} height={80} rx={12} fill={white} />
        <text
          x={590}
          y={125}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={mono}
          style={monoStyle}
          fontSize={40}
          textLength={216}
          lengthAdjust="spacingAndGlyphs"
        >
          result.ok
        </text>
        <text
          x={850}
          y={125}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={mono}
          style={monoStyle}
          fontSize={56}
          textLength={67.2}
          lengthAdjust="spacingAndGlyphs"
        >
          {"&&"}
        </text>

        {/* 右側を評価しない間は、板・物差し・日数の線と札を一緒に薄くします。 */}
        <g opacity={rightOpacity}>
          <rect x={910} y={85} width={620} height={80} rx={12} fill={white} />
          <text
            x={1220}
            y={125}
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily={mono}
            style={monoStyle}
            fontSize={40}
            textLength={504}
            lengthAdjust="spacingAndGlyphs"
          >
            {"result.days < minDays"}
          </text>
          <rect x={940} y={330} width={580} height={60} rx={12} fill={grey} />
          {Array.from({ length: 13 }, (_, day) => day).map((day) => (
            <rect key={day} x={960 + 45 * day - 2} y={330} width={4} height={16} fill={ink} />
          ))}
          {[0, 5, 10].map((day) => (
            <text
              key={day}
              x={960 + 45 * day}
              y={430}
              textAnchor="middle"
              dominantBaseline="central"
              fontFamily={mono}
              style={monoStyle}
              fontSize={32}
              textLength={String(day).length * 19.2}
              lengthAdjust="spacingAndGlyphs"
            >
              {day}
            </text>
          ))}
          <rect x={1407} y={300} width={6} height={110} fill={ink} />
          <text
            x={1410}
            y={270}
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily={mono}
            style={monoStyle}
            fontSize={36}
            textLength={237.6}
            lengthAdjust="spacingAndGlyphs"
          >
            minDays: 10
          </text>
          <g opacity={1 - blueHide}>
            <rect x={960} y={345} width={315 * daysGrow} height={30} rx={8} fill={blue} />
            <g opacity={daysLabel} transform={appear(1117, 485, daysLabel)}>
              <text
                x={1117}
                y={485}
                textAnchor="middle"
                dominantBaseline="central"
                fontFamily={mono}
                style={monoStyle}
                fontSize={36}
                fill={blue}
                textLength={151.2}
                lengthAdjust="spacingAndGlyphs"
              >
                days: 7
              </text>
            </g>
          </g>
          <Focus
            x={904}
            y={79}
            width={632}
            height={92}
            radius={18}
            show={comparisonFocus}
            hide={blueHide}
          />
          <Focus x={904} y={79} width={632} height={92} radius={18} show={finalRightFocus} />
        </g>

        <Focus
          x={384}
          y={79}
          width={412}
          height={92}
          radius={18}
          show={leftSuccessFocus}
          hide={successBlur}
        />
        <Focus
          x={384}
          y={79}
          width={412}
          height={92}
          radius={18}
          show={leftFailureFocus}
          hide={failureBlur}
        />

        {/* 移動はxとyに同じ進み具合を使います。青を消し終えてから紫を動かします。 */}
        <g opacity={1 - blueHide} transform={translate(40 + 270 * blueMove, 510 - 260 * blueMove)}>
          <ResultCard
            waiting={false}
            okFocus={blueOkFocus}
            okBlur={successBlur}
            detailFocus={comparisonFocus}
          />
        </g>
        <g transform={translate(40 + 270 * violetMove, 740 - 490 * violetMove)}>
          <ResultCard waiting okFocus={violetOkFocus} okBlur={failureBlur} />
        </g>

        <rect x={1040} y={600} width={480} height={170} rx={24} fill={grey} />
        <text x={1070} y={645} dominantBaseline="central" fontSize={36}>
          返す値
        </text>
        <g opacity={trueValue * (1 - blueHide)} transform={appear(1280, 715, trueValue)}>
          <text
            x={1280}
            y={715}
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily={mono}
            style={monoStyle}
            fontSize={72}
            fill={blue}
            textLength={172.8}
            lengthAdjust="spacingAndGlyphs"
          >
            true
          </text>
        </g>
        <g opacity={falseValue} transform={appear(1280, 715, falseValue)}>
          <text
            x={1280}
            y={715}
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily={mono}
            style={monoStyle}
            fontSize={72}
            fill={violet}
            textLength={216}
            lengthAdjust="spacingAndGlyphs"
          >
            false
          </text>
        </g>
        <g opacity={conclusion} transform={appear(1220, 30, conclusion)}>
          <text x={1220} y={30} textAnchor="middle" dominantBaseline="central" fontSize={40}>
            ここに来るのは成功だけ
          </text>
        </g>
      </g>
    </svg>
  );
}
