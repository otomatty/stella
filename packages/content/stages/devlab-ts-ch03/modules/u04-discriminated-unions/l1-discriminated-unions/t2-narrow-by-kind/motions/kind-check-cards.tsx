// 文と動きの対応。7文の開始に合わせ、コマの時刻だけで描きます。
// 0: 「item には、本とDVDのどちらかが来ます。」前の動画の最後の位置にカード2枚・|・札Aを出します。
// 1: 「if で、kind が book と等しいかを比べます。」条件の板を出し、続けて両方のkind行を囲みます。
// 2: 「if の中では、DVDの形が外れます。」DVDを0.2へ薄め、|とDVDの枠を消し、札Aを消して札Bを出します。
// 3: 「残った本の形には、pages があります。」本のkind枠を消してからpages枠を出します。
// 4: 「ページ数を読んで、96ページを返します。」本の下に返す値の札を出します。
// 5: 「本のときはもう返したので、if のあとにはDVDだけが来ます。」本と値の札を0.2へ薄め、枠を消します。
//    DVDを1へ戻し、札Bを消して札Cを出します。薄める・戻す動きは不透明度だけです。
// 6: 「DVDの形の minutes を読み、40分を返します。」minutes枠を出してからDVDの下に値の札を出します。
//
// 各文の終わりの主な矩形 [x, y, 幅, 高さ]。枠は線幅を含む外周です。
// 0〜6共通: 本[170,330,620,380]、DVD[1130,330,620,380]、範囲の札[700,190,520,90]。
// カード内の白い行: 本[200,430,560,110]・[200,560,560,110]、DVD[1160,430,560,110]・[1160,560,560,110]。
// 0: 共通矩形・札A。|の文字領域[912,440,96,160]。
// 1: 共通矩形・札A・|に、条件の板[520,40,880,110]、内側の白い板[536,56,848,78]を追加。
//    kind枠は本[192,422,576,126]、DVD[1152,422,576,126]。
// 2: 共通矩形・条件の板・札B、本のkind枠[192,422,576,126]。DVDは0.2、|とDVD枠は非表示。
// 3: 共通矩形・条件の板・札B、本のpages枠[192,552,576,126]。DVDは0.2。
// 4: 文3の矩形に、本の値の札[330,750,300,96]を追加。
// 5: 共通矩形・条件の板・札C、本の値の札[330,750,300,96]。本と値の札は0.2、枠なし、DVDは1。
// 6: 文5の矩形に、DVDのminutes枠[1152,552,576,126]、値の札[1290,750,300,96]を追加。
// 独立した板・カード・札は重ならず、最下端はy=846。字幕用のy>960は空けます。

import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const violet = "#8330C7";
const grey = "#DDDDE2";
const ink = "#0E0E10";
const pink = "#E62F9A";
const white = "#FFFFFF";
const mono = "JetBrains Mono";
// | も一文字として見せます。等幅の text すべてにこの style を付けます。
const monoStyle = {
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const translate = (x: number, y: number) => "translate(" + x + " " + y + ")";
const appear = (x: number, y: number, progress: number) =>
  translate(x, y) + " scale(" + (0.94 + 0.06 * progress) + ") " + translate(-x, -y);

// カード内の座標。等幅48pxの一文字を28.8pxに固定し、語間も一文字分空けます。
// 白い板はx=30から590、文字はx=60から。最長のkind行も右に213.2px残ります。
function RecordRow({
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
  const label = property + ":";
  return (
    <g>
      <rect x={30} y={y} width={560} height={110} rx={16} fill={white} />
      <text
        x={60}
        y={y + 55}
        dominantBaseline="central"
        fontFamily={mono}
        style={monoStyle}
        fontSize={48}
        fill={ink}
        xmlSpace="preserve"
      >
        <tspan textLength={label.length * 28.8} lengthAdjust="spacingAndGlyphs">
          {label}
        </tspan>
        <tspan
          x={60 + (label.length + 1) * 28.8}
          textLength={value.length * 28.8}
          lengthAdjust="spacingAndGlyphs"
          fill={color}
        >
          {value}
        </tspan>
      </text>
    </g>
  );
}

// 枠は板の外側6px、線幅4px。現れるときだけ縮尺を変え、消えるときは不透明度だけです。
function RowFocus({ y, show, hide }: { y: number; show: number; hide: number }) {
  return (
    <g opacity={show * (1 - hide)} transform={appear(310, y + 55, show)}>
      <rect
        x={24}
        y={y - 6}
        width={572}
        height={122}
        rx={22}
        fill="none"
        stroke={pink}
        strokeWidth={4}
      />
    </g>
  );
}

function RecordCard({
  dvd,
  kind,
  kindFocus,
  kindBlur,
  detailFocus,
  detailBlur,
}: {
  dvd: boolean;
  kind: number;
  kindFocus: number;
  kindBlur: number;
  detailFocus: number;
  detailBlur: number;
}) {
  const color = dvd ? violet : blue;
  return (
    <g>
      <rect width={620} height={380} rx={28} fill={color} />
      <text x={60} y={62} fontSize={44} fill={white}>
        {dvd ? "DVDの記録" : "本の記録"}
      </text>
      <g opacity={kind} transform={appear(310, 155, kind)}>
        <RecordRow y={100} property="kind" value={dvd ? '"dvd"' : '"book"'} color={color} />
      </g>
      <RecordRow
        y={230}
        property={dvd ? "minutes" : "pages"}
        value={dvd ? "40" : "96"}
        color={color}
      />
      <RowFocus y={100} show={kindFocus} hide={kindBlur} />
      <RowFocus y={230} show={detailFocus} hide={detailBlur} />
    </g>
  );
}

export default function KindCheckCards({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  const progress = (index: number, start: number, end: number) => {
    const beat = beats[index];
    const pace = beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 2.2) : 1;
    return interpolate(at(index), [start * pace, end * pace], [0, 1], clamp);
  };
  const opening = progress(0, 0, 0.5);
  const condition = progress(1, 0, 0.5);
  const kindFocus = progress(1, 0.6, 1);
  const inside = progress(2, 0, 0.5);
  const dvdKindBlur = progress(2, 0, 0.25);
  const scopeAHide = progress(2, 0, 0.25);
  const scopeBShow = progress(2, 0.3, 0.6);
  const bookKindBlur = progress(3, 0, 0.25);
  const pagesFocus = progress(3, 0.3, 0.65);
  const pagesValue = progress(4, 0, 0.5);
  const after = progress(5, 0, 0.5);
  const pagesBlur = progress(5, 0, 0.25);
  const scopeBHide = progress(5, 0, 0.25);
  const scopeCShow = progress(5, 0.3, 0.6);
  const minutesFocus = progress(6, 0, 0.4);
  const minutesValue = progress(6, 0.5, 0.95);
  const bookOpacity = opening * (1 - 0.8 * after);
  const dvdOpacity = opening * (1 - 0.8 * inside * (1 - after));

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      <g opacity={condition} transform={appear(960, 95, condition)}>
        <rect x={520} y={40} width={880} height={110} rx={20} fill={grey} />
        <rect x={536} y={56} width={848} height={78} rx={14} fill={white} />
        <text
          x={960}
          y={95}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={mono}
          style={monoStyle}
          fontSize={48}
          textLength={25 * 28.8}
          lengthAdjust="spacingAndGlyphs"
          xmlSpace="preserve"
        >
          <tspan>{"if (item.kind === "}</tspan>
          <tspan fill={blue}>{'"book"'}</tspan>
          <tspan>{")"}</tspan>
        </text>
      </g>

      <g opacity={opening} transform={appear(960, 235, opening)}>
        <rect x={700} y={190} width={520} height={90} rx={16} fill={grey} />
        <text
          x={960}
          y={235}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={mono}
          style={monoStyle}
          fontSize={44}
          textLength={17 * 26.4}
          lengthAdjust="spacingAndGlyphs"
          opacity={1 - scopeAHide}
        >
          item: LibraryItem
        </text>
        {/* 消す区間と出す区間を分け、二つの文字を同時に見せません。 */}
        <g opacity={scopeBShow * (1 - scopeBHide)} transform={appear(960, 235, scopeBShow)}>
          <text
            x={960}
            y={235}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={44}
            style={monoStyle}
          >
            <tspan fontFamily={mono} style={monoStyle}>
              if
            </tspan>
            <tspan fontFamily="Noto Sans JP"> の中</tspan>
          </text>
        </g>
        <g opacity={scopeCShow} transform={appear(960, 235, scopeCShow)}>
          <text
            x={960}
            y={235}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={44}
            style={monoStyle}
          >
            <tspan fontFamily={mono} style={monoStyle}>
              if
            </tspan>
            <tspan fontFamily="Noto Sans JP"> のあと</tspan>
          </text>
        </g>
      </g>

      <g opacity={bookOpacity} transform={translate(170, 330)}>
        <g transform={appear(310, 190, opening)}>
          <RecordCard
            dvd={false}
            kind={1}
            kindFocus={kindFocus}
            kindBlur={bookKindBlur}
            detailFocus={pagesFocus}
            detailBlur={pagesBlur}
          />
        </g>
      </g>
      <g opacity={dvdOpacity} transform={translate(1130, 330)}>
        <g transform={appear(310, 190, opening)}>
          <RecordCard
            dvd
            kind={1}
            kindFocus={kindFocus}
            kindBlur={dvdKindBlur}
            detailFocus={minutesFocus}
            detailBlur={0}
          />
        </g>
      </g>
      <g opacity={opening * (1 - inside)} transform={appear(960, 520, opening)}>
        <text
          x={960}
          y={520}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={mono}
          style={monoStyle}
          fontSize={160}
          textLength={96}
          lengthAdjust="spacingAndGlyphs"
        >
          |
        </text>
      </g>

      <g opacity={pagesValue * (1 - 0.8 * after)} transform={appear(480, 798, pagesValue)}>
        <rect x={330} y={750} width={300} height={96} rx={16} fill={blue} />
        <text
          x={480}
          y={798}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={48}
          fill={white}
        >
          96ページ
        </text>
      </g>
      <g opacity={minutesValue} transform={appear(1440, 798, minutesValue)}>
        <rect x={1290} y={750} width={300} height={96} rx={16} fill={violet} />
        <text
          x={1440}
          y={798}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={48}
          fill={white}
        >
          40分
        </text>
      </g>
    </svg>
  );
}
