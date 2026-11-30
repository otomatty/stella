// 文と動きの対応。文の開始に合わせ、時刻だけで配置・縮尺・不透明度を決めます。
// 0: 「記録カードを、switch の分かれ道に通します。」道・札・出口・末尾とDVDを出します。
// 1: 「DVDのカードは、dvd の case へ進みます。」DVDを中央の道へ進め、caseの札を囲みます。
// 2: 「return で40分を返し、関数を終えます。」DVDを出口の手前で消し、出口を囲んで40分を出します。
// 3: 「本のカードも、book の case で返して終わります。」枠を消します。
//    本を幹から上の道へ曲げ、出口の手前で消して96ページを出します。
// 4: 「どの候補も返すので、関数の末尾まで来る道はありません。」両出口を囲みます。
//    下の道と末尾を0.35に薄め、「ここまで来る道はありません」を出します。
// 5: 「dvd の case が無いと、DVDは末尾まで進みます。」枠と下の文を消します。
//    dvdの横道・札・出口・40分を0.12に薄め、下の道と末尾を戻します。
//    新しいDVDを幹から下の道へ曲げ、末尾の手前で止めます。
// 6: 「末尾には、返す文字列がありません。」末尾を囲み、「返す文字列がありません」を出します。
//
// 各beat末尾の主要矩形[x,y,幅,高さ]。白い板・文字は台や札の部品です。
// 0〜6の固定配置: 幹[60,430,640,100]、上の縦道[700,170,220,360]、横道[700,170,780,100]。
//    中央の道[700,430,780,100]、下の縦道[700,430,220,400]、横道[700,730,780,100]。
//    switch札[120,330,496,80]、book札[960,86,352,72]、dvd札[960,346,328,72]。
//    book出口[1480,140,280,160]、dvd出口[1480,400,280,160]、末尾[1480,700,280,160]。
//    switchとcaseの札は指定より16px広げ、内側8pxの白い板と文字の左右24pxを確保します。
// 0: DVD[100,438,200,84]。1: DVD[1000,438,200,84]、case枠の外周[952,338,344,88]。
// 2: カードなし。40分[1500,580,240,80]、dvd出口枠の外周[1472,392,296,176]。
// 3: カード・枠なし。96ページ[1500,40,240,80]、40分は同じ。
// 4: 値の札は同じ。両出口枠の外周[1472,132,296,176]・[1472,392,296,176]。
//    下の文の領域[770,875,640,60]。下の道と末尾は不透明度0.35です。
// 5: 枠・下の文なし。DVD[1260,738,200,84]、値の札は同じ。
//    dvdの横道はx=920から、札・出口・40分とともに不透明度0.12です。
// 6: DVDと値の札は同じ。末尾枠の外周[1472,692,296,176]、下の文の領域[830,875,520,60]。
// 動くカードの中心は分かれ目x=810、横道y=220・480・780を通ります。
// 出口へ進むカードは中心x=1370までに不透明度だけで消し、台の左端x=1480と重ねません。

import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const violet = "#8330C7";
const grey = "#DDDDE2";
const lightGrey = "#EEEEF1";
const ink = "#0E0E10";
const pink = "#E62F9A";
const white = "#FFFFFF";
const mono = "JetBrains Mono";
// 記号も一文字ずつ見せます。等幅のtextすべてにこのstyleを付けます。
const monoStyle = {
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const translate = (x: number, y: number) => "translate(" + x + " " + y + ")";
const appear = (x: number, y: number, progress: number) =>
  translate(x, y) + " scale(" + (0.94 + 0.06 * progress) + ") " + translate(-x, -y);

function CaseSign({ dvd }: { dvd: boolean }) {
  const width = dvd ? 328 : 352;
  const value = dvd ? '"dvd"' : '"book"';
  return (
    <g>
      <rect width={width} height={72} rx={14} fill={grey} />
      <rect x={8} y={8} width={width - 16} height={56} rx={8} fill={white} />
      <text
        x={32}
        y={36}
        dominantBaseline="central"
        fontFamily={mono}
        style={monoStyle}
        fontSize={40}
        xmlSpace="preserve"
      >
        <tspan textLength={96} lengthAdjust="spacingAndGlyphs">
          case
        </tspan>
        <tspan
          x={152}
          textLength={value.length * 24}
          lengthAdjust="spacingAndGlyphs"
          fill={dvd ? violet : blue}
        >
          {value}
        </tspan>
        <tspan x={152 + value.length * 24} textLength={24} lengthAdjust="spacingAndGlyphs">
          :
        </tspan>
      </text>
    </g>
  );
}

function ReturnExit({ color }: { color: string }) {
  return (
    <g>
      <rect width={280} height={160} rx={16} fill={color} />
      <rect x={20} y={40} width={240} height={80} rx={12} fill={white} />
      <text
        x={140}
        y={80}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={mono}
        style={monoStyle}
        fontSize={48}
        textLength={172.8}
        lengthAdjust="spacingAndGlyphs"
      >
        return
      </text>
    </g>
  );
}

function RecordCard({
  x,
  y,
  dvd,
  show,
  hide = 0,
}: {
  x: number;
  y: number;
  dvd: boolean;
  show: number;
  hide?: number;
}) {
  const value = dvd ? '"dvd"' : '"book"';
  return (
    <g opacity={show * (1 - hide)} transform={translate(x, y)}>
      <g transform={appear(0, 0, show)}>
        <rect x={-100} y={-42} width={200} height={84} rx={16} fill={dvd ? violet : blue} />
        <text
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={mono}
          style={monoStyle}
          fontSize={36}
          textLength={value.length * 21.6}
          lengthAdjust="spacingAndGlyphs"
          fill={white}
        >
          {value}
        </text>
      </g>
    </g>
  );
}

// 枠は台や札の外側6px、線幅4px。出るときだけ縮尺を変え、消すときは不透明度だけです。
function Focus({
  x,
  y,
  width,
  height,
  show,
  hide = 0,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  show: number;
  hide?: number;
}) {
  return (
    <g opacity={show * (1 - hide)} transform={appear(x + width / 2, y + height / 2, show)}>
      <rect
        x={x - 6}
        y={y - 6}
        width={width + 12}
        height={height + 12}
        rx={22}
        fill="none"
        stroke={pink}
        strokeWidth={4}
      />
    </g>
  );
}

export default function SwitchTracks({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  const progress = (index: number, start: number, end: number) => {
    const beat = beats[index];
    const pace = beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 2.2) : 1;
    return interpolate(at(index), [start * pace, end * pace], [0, 1], clamp);
  };
  const opening = progress(0, 0, 0.5);
  const dvdShow = progress(0, 0.1, 0.5);
  const dvdAlong = progress(1, 0, 1.5);
  const caseFocus = progress(1, 0, 0.35);
  const caseBlur = progress(2, 0, 0.25);
  const dvdOut = progress(2, 0.1, 1.2);
  const dvdGone = progress(2, 0.35, 1.2);
  const dvdExitFocus = progress(2, 0.3, 0.6);
  const dvdExitBlur = progress(3, 0, 0.25);
  const minutes = progress(2, 1.3, 1.8);
  const bookShow = progress(3, 0, 0.3);
  const bookAlong = progress(3, 0.35, 0.95);
  const bookUp = progress(3, 0.95, 1.35);
  const bookOut = progress(3, 1.35, 1.95);
  const bookGone = progress(3, 1.6, 1.95);
  const pages = progress(3, 1.95, 2.15);
  const bothFocus = progress(4, 0, 0.4);
  const endDim = progress(4, 0, 0.5);
  const noRoute = progress(4, 0.55, 1);
  const removeCase = progress(5, 0, 0.4);
  const resetFocus = progress(5, 0, 0.25);
  const missingShow = progress(5, 0.4, 0.7);
  const missingAlong = progress(5, 0.7, 1.15);
  const missingDown = progress(5, 1.15, 1.55);
  const missingOut = progress(5, 1.55, 2.1);
  const endFocus = progress(6, 0, 0.4);
  const noValue = progress(6, 0.45, 0.9);
  const endOpacity = 1 - 0.65 * endDim * (1 - removeCase);
  const dvdOpacity = 1 - 0.88 * removeCase;

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      <g opacity={opening} transform={appear(910, 440, opening)}>
        {/* 下の道を先に描き、分かれ目の面は上・中央の道で覆います。 */}
        <g opacity={endOpacity}>
          <path d="M700 430 H920 V730 H1480 V830 H700 Z" fill={lightGrey} />
          <g transform={translate(1480, 700)}>
            <rect width={280} height={160} rx={16} fill={grey} />
            <rect x={20} y={15} width={240} height={70} rx={12} fill={white} />
            <text
              x={140}
              y={50}
              textAnchor="middle"
              dominantBaseline="central"
              fontFamily={mono}
              style={monoStyle}
              fontSize={48}
              textLength={28.8}
              lengthAdjust="spacingAndGlyphs"
            >
              {"}"}
            </text>
            <text x={140} y={120} textAnchor="middle" dominantBaseline="central" fontSize={36}>
              関数の末尾
            </text>
          </g>
        </g>
        <path d="M110 430 H700 V530 H110 A50 50 0 0 1 110 430 Z" fill={grey} />
        <path d="M700 170 H1480 V270 H920 V530 H700 Z" fill={grey} />
        {/* 分かれ目x=700〜920は残し、その右側だけを薄くします。 */}
        <g opacity={dvdOpacity}>
          <rect x={920} y={430} width={560} height={100} fill={grey} />
          <g transform={translate(960, 346)}>
            <CaseSign dvd />
          </g>
          <g transform={translate(1480, 400)}>
            <ReturnExit color={violet} />
          </g>
        </g>
        <g transform={translate(960, 86)}>
          <CaseSign dvd={false} />
        </g>
        <g transform={translate(1480, 140)}>
          <ReturnExit color={blue} />
        </g>
        <rect x={120} y={330} width={496} height={80} rx={16} fill={grey} />
        <rect x={128} y={338} width={480} height={64} rx={10} fill={white} />
        <text
          x={368}
          y={370}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={mono}
          style={monoStyle}
          fontSize={40}
          textLength={432}
          lengthAdjust="spacingAndGlyphs"
        >
          switch (item.kind)
        </text>
      </g>

      <Focus x={960} y={346} width={328} height={72} show={caseFocus} hide={caseBlur} />
      <Focus x={1480} y={400} width={280} height={160} show={dvdExitFocus} hide={dvdExitBlur} />
      <Focus x={1480} y={140} width={280} height={160} show={bothFocus} hide={resetFocus} />
      <Focus x={1480} y={400} width={280} height={160} show={bothFocus} hide={resetFocus} />
      <Focus x={1480} y={700} width={280} height={160} show={endFocus} />

      <g opacity={pages} transform={appear(1620, 80, pages)}>
        <rect x={1500} y={40} width={240} height={80} rx={14} fill={blue} />
        <text
          x={1620}
          y={80}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={44}
          fill={white}
        >
          96ページ
        </text>
      </g>
      <g opacity={minutes * dvdOpacity} transform={appear(1620, 620, minutes)}>
        <rect x={1500} y={580} width={240} height={80} rx={14} fill={violet} />
        <text
          x={1620}
          y={620}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={44}
          fill={white}
        >
          40分
        </text>
      </g>

      <RecordCard
        x={200 + 900 * dvdAlong + 270 * dvdOut}
        y={480}
        dvd
        show={dvdShow}
        hide={dvdGone}
      />
      <RecordCard
        x={200 + 610 * bookAlong + 560 * bookOut}
        y={480 - 260 * bookUp}
        dvd={false}
        show={bookShow}
        hide={bookGone}
      />
      <RecordCard
        x={200 + 610 * missingAlong + 550 * missingOut}
        y={480 + 300 * missingDown}
        dvd
        show={missingShow}
      />

      <g opacity={noRoute * (1 - resetFocus)} transform={appear(1090, 905, noRoute)}>
        <text x={1090} y={905} textAnchor="middle" dominantBaseline="central" fontSize={40}>
          ここまで来る道はありません
        </text>
      </g>
      <g opacity={noValue} transform={appear(1090, 905, noValue)}>
        <text x={1090} y={905} textAnchor="middle" dominantBaseline="central" fontSize={40}>
          返す文字列がありません
        </text>
      </g>
    </svg>
  );
}
