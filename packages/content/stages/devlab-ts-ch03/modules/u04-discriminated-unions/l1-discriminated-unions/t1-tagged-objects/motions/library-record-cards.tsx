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

// 文と動きの対応。6文の開始に合わせ、時刻だけで配置・縮尺・不透明度を決めます。
// 0: 「町の図書室では、本とDVDを貸し出します。」棚・本・DVDを出します。
// 1: 「本の記録には、ページ数を書きます。」本のカードを36px下げながら出します。
//    2行目のpages: 96だけを見せ、1行目の板はまだ出しません。
// 2: 「DVDの記録には、再生時間を書きます。」DVDのカードも同様に出します。
// 3: 「どちらの記録にも、種類を表す kind を付けます。」1行目を出してから囲みます。
// 4: 「残りの項目は、種類ごとに違います。」1行目の枠を消して2行目を囲みます。
// 5: 「二つの形を縦棒でつなぎ、一つの型にします。」枠と棚・実物を消します。
//    カードを上へ70px、左右へ80pxずつ動かし、移動後に | とLibraryItemの札を出します。
//
// 各beat末尾の主要矩形[x,y,幅,高さ]。行と文字はカード、円盤はDVDケースの部品です。
// 0〜4: 棚[160,330,1600,24]、本[470,70,212,260]、DVD[1250,70,220,260]。
// 0: カードなし。1: 本のカード[250,400,620,380]、2行目[280,630,560,110]。
// 2〜4: 本のカードは同じ、DVDのカード[1050,400,620,380]、2行目[1080,630,560,110]。
// 3〜4: 1行目は本[280,500,560,110]、DVD[1080,500,560,110]。
// 3: 枠の外周は本[272,492,576,126]、DVD[1072,492,576,126]。
// 4: 枠の外周は本[272,622,576,126]、DVD[1072,622,576,126]。
// 5: 棚・実物・枠なし。本のカード[170,330,620,380]、DVDのカード[1130,330,620,380]。
//    本の行[200,430,560,110]・[200,560,560,110]、DVDの行[1160,430,560,110]・[1160,560,560,110]。
//    型名の札[750,188,420,84]、縦棒の文字領域[912,440,96,160]。
export default function LibraryRecordCards({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  const progress = (index: number, start: number, end: number) => {
    const beat = beats[index];
    const pace = beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 2.2) : 1;
    return interpolate(at(index), [start * pace, end * pace], [0, 1], clamp);
  };
  const opening = progress(0, 0, 0.5);
  const book = progress(1, 0, 0.6);
  const dvd = progress(2, 0, 0.6);
  const kind = progress(3, 0, 0.55);
  const kindFocus = progress(3, 0.65, 1);
  const kindBlur = progress(4, 0, 0.25);
  const detailFocus = progress(4, 0.3, 0.65);
  const detailBlur = progress(5, 0, 0.3);
  const shelfGone = progress(5, 0, 0.3);
  const move = progress(5, 0.35, 1.35);
  const union = progress(5, 1.4, 1.8);
  const typeName = progress(5, 1.65, 2.1);
  const rows = { kind, kindFocus, kindBlur, detailFocus, detailBlur };

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      <g opacity={opening * (1 - shelfGone)} transform={appear(960, 212, opening)}>
        <rect x={160} y={330} width={1600} height={24} rx={12} fill={grey} />
        <rect x={470} y={70} width={190} height={260} rx={12} fill={blue} />
        <rect x={660} y={84} width={22} height={232} rx={6} fill={grey} />
        <rect x={500} y={150} width={130} height={36} rx={8} fill={white} />
        <rect x={1250} y={70} width={220} height={260} rx={16} fill={violet} />
        <circle cx={1360} cy={200} r={86} fill={white} />
        <circle cx={1360} cy={200} r={34} fill={grey} />
        <circle cx={1360} cy={200} r={12} fill={white} />
      </g>

      <g opacity={book} transform={translate(250 - 80 * move, 364 + 36 * book - 70 * move)}>
        <g transform={appear(310, 190, book)}>
          <RecordCard dvd={false} {...rows} />
        </g>
      </g>
      <g opacity={dvd} transform={translate(1050 + 80 * move, 364 + 36 * dvd - 70 * move)}>
        <g transform={appear(310, 190, dvd)}>
          <RecordCard dvd {...rows} />
        </g>
      </g>

      <g opacity={union} transform={appear(960, 520, union)}>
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
      <g opacity={typeName} transform={appear(960, 230, typeName)}>
        <rect x={750} y={188} width={420} height={84} rx={16} fill={grey} />
        <text
          x={960}
          y={230}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={mono}
          style={monoStyle}
          fontSize={48}
          textLength={316.8}
          lengthAdjust="spacingAndGlyphs"
        >
          LibraryItem
        </text>
      </g>
    </svg>
  );
}
