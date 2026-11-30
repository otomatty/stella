// 文と動きの対応。6文の開始に合わせ、コマの時刻だけで描きます。
// 0: 机と空席の札、左に青い M-21 のカードを出します。
// 1: 空席の札の phase 行をピンクの枠で囲みます。
// 2: M-21 が札の手前 (中心 x=460) まで進んで消え、元の札は右へ縮んで移り、使用中の新しい札が机に出ます。
// 3: 新しい札の memberCode 行を囲みます。
// 4: 紫の M-35 が左に出て右へ進み、少し戻って止まり、✕と「席は使用中」を出します。
// 5: 新しい札を囲み、机の下に「元の値を返す」の札を出します。
//
// 主な矩形 [x, y, 幅, 高さ]。
// 札 (机の上) [660,300,600,300]、札の台 [920,600,80,20]、机の天板 [560,620,800,40]、脚 [600,660,30,240]・[1290,660,30,240]。
// 元の札 (文2のあと) は 0.6 倍で [1500,330,360,180]、上に「元の札」[1680,300]。
// 会員カード [120,370,360,200]。✕の丸 中心[300,290] 半径48、「席は使用中」中心[300,640]。
// 「元の値を返す」の札 [800,850,320,70]。最下端は y=920。字幕用の y>960 は空けます。

import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const violet = "#8330C7";
const grey = "#DDDDE2";
const sideGrey = "#B8B8C2";
const ink = "#0E0E10";
const pink = "#E62F9A";
const white = "#FFFFFF";
const mono = "JetBrains Mono";
const monoStyle = {
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const translate = (x: number, y: number) => "translate(" + x + " " + y + ")";
const appear = (x: number, y: number, progress: number) =>
  translate(x, y) + " scale(" + (0.94 + 0.06 * progress) + ") " + translate(-x, -y);

// 札の中の 1 行。等幅40pxの一文字を24pxに固定します。白い板は x=30〜570、文字は x=54 から。
// いちばん長い memberCode の行も右に84px残ります。
function PlateRow({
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
      <rect x={30} y={y} width={540} height={80} rx={14} fill={white} />
      <text
        x={54}
        y={y + 40}
        dominantBaseline="central"
        fontFamily={mono}
        style={monoStyle}
        fontSize={40}
        fill={ink}
        xmlSpace="preserve"
      >
        <tspan textLength={label.length * 24} lengthAdjust="spacingAndGlyphs">
          {label}
        </tspan>
        <tspan
          x={54 + (label.length + 1) * 24}
          textLength={value.length * 24}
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
function Focus({
  x,
  y,
  width,
  height,
  show,
  hide,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  show: number;
  hide: number;
}) {
  return (
    <g opacity={show * (1 - hide)} transform={appear(x + width / 2, y + height / 2, show)}>
      <rect
        x={x - 6}
        y={y - 6}
        width={width + 12}
        height={height + 12}
        rx={20}
        fill="none"
        stroke={pink}
        strokeWidth={4}
      />
    </g>
  );
}

// 札の左上を原点に 600×300 で描きます。
function SeatPlate({ taken }: { taken: boolean }) {
  return (
    <g>
      <rect width={600} height={300} rx={24} fill={taken ? blue : grey} />
      <text
        x={300}
        y={52}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={44}
        fill={taken ? white : ink}
      >
        {taken ? "使用中" : "空席"}
      </text>
      <PlateRow
        y={100}
        property="phase"
        value={taken ? '"taken"' : '"free"'}
        color={taken ? blue : ink}
      />
      {taken ? <PlateRow y={192} property="memberCode" value={'"M-21"'} color={blue} /> : null}
    </g>
  );
}

// 1-1-1 と同じ会員カード。中心を原点に 360×200 で描きます。
function MemberCard({ value, color }: { value: string; color: string }) {
  return (
    <g>
      <rect x={-180} y={-100} width={360} height={200} rx={24} fill={color} />
      <circle cx={-132} cy={-57} r={16} fill={white} />
      <path d="M-160 -18 A28 28 0 0 1 -104 -18 Z" fill={white} />
      <text x={28} y={-32} textAnchor="middle" fontSize={40} fill={white}>
        会員番号
      </text>
      <text
        y={62}
        textAnchor="middle"
        fontFamily={mono}
        style={monoStyle}
        fontSize={72}
        fill={white}
      >
        {value}
      </text>
    </g>
  );
}

export default function SeatPlateSwap({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  const progress = (index: number, start: number, end: number) => {
    const beat = beats[index];
    const pace = beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 2.2) : 1;
    return interpolate(at(index), [start * pace, end * pace], [0, 1], clamp);
  };

  const opening = progress(0, 0, 0.5);
  const firstCard = progress(0, 0.4, 0.9);
  const phaseFocus = progress(1, 0, 0.4);
  const cardMove = progress(2, 0, 0.45);
  const cardGone = progress(2, 0.3, 0.5);
  const phaseFocusHide = progress(2, 0, 0.2);
  const oldMove = progress(2, 0.35, 0.75);
  const newPlate = progress(2, 0.6, 1);
  const memberFocus = progress(3, 0, 0.4);
  const memberFocusHide = progress(4, 0, 0.2);
  const secondCard = progress(4, 0, 0.35);
  const push = progress(4, 0.35, 0.6);
  const back = progress(4, 0.6, 0.8);
  const refuse = progress(4, 0.7, 1);
  const plateFocus = progress(5, 0, 0.4);
  const returnTag = progress(5, 0.3, 0.7);

  // 元の札: 机の上 (660,300) 等倍 → 右 (1500,330) 0.6 倍。
  const oldX = interpolate(oldMove, [0, 1], [660, 1500]);
  const oldY = interpolate(oldMove, [0, 1], [300, 330]);
  const oldScale = interpolate(oldMove, [0, 1], [1, 0.6]);
  const cardX = interpolate(cardMove, [0, 1], [300, 460]);
  const cardY = interpolate(cardMove, [0, 1], [470, 470]);
  const secondX = 300 + 60 * push - 36 * back;

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      <g opacity={opening} transform={appear(960, 760, opening)}>
        <rect x={600} y={660} width={30} height={240} fill={sideGrey} />
        <rect x={1290} y={660} width={30} height={240} fill={sideGrey} />
        <rect x={560} y={620} width={800} height={40} rx={8} fill={grey} />
        <rect x={920} y={600} width={80} height={20} fill={sideGrey} />
      </g>

      {/* 元の札。新しい札を作っても書き換えず、右へ移すだけです。 */}
      <g opacity={opening} transform={translate(oldX, oldY) + " scale(" + oldScale + ")"}>
        <g transform={appear(300, 150, opening)}>
          <SeatPlate taken={false} />
        </g>
      </g>
      <g opacity={oldMove} transform={appear(1680, 300, oldMove)}>
        <text x={1680} y={300} textAnchor="middle" dominantBaseline="central" fontSize={40}>
          元の札
        </text>
      </g>
      <Focus x={690} y={400} width={540} height={80} show={phaseFocus} hide={phaseFocusHide} />

      <g opacity={newPlate} transform={translate(660, 300)}>
        <g transform={appear(300, 150, newPlate)}>
          <SeatPlate taken />
        </g>
      </g>
      <Focus x={690} y={492} width={540} height={80} show={memberFocus} hide={memberFocusHide} />
      <Focus x={660} y={300} width={600} height={300} show={plateFocus} hide={0} />

      <g opacity={firstCard * (1 - cardGone)} transform={translate(cardX, cardY)}>
        <g transform={"scale(" + (0.94 + 0.06 * firstCard) + ")"}>
          <MemberCard value="M-21" color={blue} />
        </g>
      </g>

      <g opacity={secondCard} transform={translate(secondX, 470)}>
        <g transform={"scale(" + (0.94 + 0.06 * secondCard) + ")"}>
          <MemberCard value="M-35" color={violet} />
        </g>
      </g>
      <g opacity={refuse} transform={appear(300, 290, refuse)}>
        <circle cx={300} cy={290} r={48} fill={pink} />
        <path
          d="M280 270 L320 310 M320 270 L280 310"
          stroke={white}
          strokeWidth={10}
          strokeLinecap="round"
        />
      </g>
      <g opacity={refuse} transform={appear(300, 640, refuse)}>
        <text x={300} y={640} textAnchor="middle" dominantBaseline="central" fontSize={40}>
          席は使用中
        </text>
      </g>

      <g opacity={returnTag} transform={appear(960, 885, returnTag)}>
        <rect x={800} y={850} width={320} height={70} rx={16} fill={grey} />
        <text x={960} y={885} textAnchor="middle" dominantBaseline="central" fontSize={40}>
          元の値を返す
        </text>
      </g>
    </svg>
  );
}
