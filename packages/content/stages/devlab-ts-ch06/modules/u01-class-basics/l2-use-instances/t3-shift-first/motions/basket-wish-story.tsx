// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「返却かごに、本を戻す棚の番号が一件入っています。」かごが出て、札「B2」が入る。青の付箋 shelfCodes がかごの手前の面に貼られる。
// 1 「係は、かごの先頭から番号を取り出したいと思います。」かごの右に紫の破線の枠 (行き先) が出て、天板の上に立つ札「B2」の薄い写しが示される。
// 2 「取り出した番号は、かごに残しません。」かごの中の札をピンクの破線の枠で囲み、札を薄くする。
// 3 「どう書けばよいでしょうか。」右端にピンクの「?」。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: かご [620,480,520,165] (下端は天板の上端 645)、札「B2」 [825,380,110,170] (下の 60px は手前の面に隠れる)、青の付箋 [660,545,300,70]。
// 1: 0 に 行き先の枠 [1280,467,134,186]、薄い写し [1292,475,110,170] (下端は天板の上端)。
// 2: 札の見えている部分をピンクの破線の枠 [817,372,126,128] で囲み、札を薄く (不透明度 0.3)。
// 3: 2 に「?」 [1720,330,200,260] (白い地なし)。

import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";
import seatTag from "../assets/art/seat-tag.png";

type Rect = { x: number; y: number; width: number; height: number };

const blue = "#2563EB";
const violet = "#8330C7";
const pink = "#E62F9A";
const ink = "#0E0E10";
const grey = "#DDDDE2";
const mono = "JetBrains Mono";
const japanese = "Noto Sans JP";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easeOut = (progress: number) => 1 - (1 - progress) ** 3;
const center = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

const basket: Rect = { x: 620, y: 480, width: 520, height: 165 };
const tag: Rect = { x: 825, y: 380, width: 110, height: 170 };
const target: Rect = { x: 1280, y: 467, width: 134, height: 186 };
const weave = "#B9B9C4";
const rim = "#C6C6CE";

function position({ x, y, width, height }: Rect) {
  return { position: "absolute", left: x, top: y, width, height } as const;
}

function Tag({ rect, opacity, y }: { rect: Rect; opacity: number; y?: number }) {
  const top = y ?? rect.y;
  return (
    <div style={{ opacity }}>
      <Img src={seatTag} alt="" style={position({ ...rect, y: top })} />
      <div
        style={{
          ...position({ x: rect.x + 11, y: top + 14, width: 88, height: 100 }),
          ...center,
          color: ink,
          fontFamily: mono,
          fontSize: 50,
          fontVariantLigatures: "none",
        }}
      >
        B2
      </div>
    </div>
  );
}

function Basket({ show }: { show: number }) {
  // 上が広く下が狭い台形。縁は太い帯、編み目は濃い灰の線。
  const body = "M 8 8 H 512 L 468 160 H 52 Z";
  return (
    <svg
      width={basket.width}
      height={basket.height}
      viewBox={`0 0 ${basket.width} ${basket.height}`}
      style={{
        ...position(basket),
        opacity: show,
        transform: `scale(${0.94 + 0.06 * show})`,
        transformOrigin: "50% 100%",
      }}
    >
      <defs>
        <clipPath id="basket-body">
          <path d={body} />
        </clipPath>
      </defs>
      <path d={body} fill={grey} stroke={grey} strokeWidth={10} strokeLinejoin="round" />
      <g clipPath="url(#basket-body)" stroke={weave} strokeWidth={5}>
        {[62, 100, 138].map((y) => (
          <line key={y} x1={0} x2={basket.width} y1={y} y2={y} />
        ))}
        {[90, 175, 260, 345, 430].map((x) => (
          <line key={x} x1={x} x2={x} y1={0} y2={basket.height} />
        ))}
      </g>
      <rect x={0} y={0} width={basket.width} height={36} rx={14} fill={rim} />
    </svg>
  );
}

function DashedFrame({ rect, color, opacity }: { rect: Rect; color: string; opacity: number }) {
  return (
    <div
      style={{
        ...position(rect),
        border: `4px dashed ${color}`,
        borderRadius: 14,
        boxSizing: "border-box",
        opacity,
      }}
    />
  );
}

export default function BasketWishStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [2.0, 1.5, 1.2, 1.2]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);

  const basketShow = easeOut(progress(0, 0, 0.4));
  const tagDrop = progress(0, 0.4, 0.5);
  const note = easeOut(progress(0, 1.2, 0.4));
  const wish = easeOut(progress(1, 0, 0.4));
  const frameIn = progress(2, 0, 0.4);
  const fade = progress(2, 0.3, 0.4);
  const question = easeOut(progress(3, 0, 0.4));
  const tagY = tag.y - 60 * (1 - easeOut(tagDrop));

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      <div style={{ opacity: basketShow }}>
        <Tag rect={tag} y={tagY} opacity={Math.min(1, tagDrop * 4) * (1 - 0.7 * fade)} />
        <Basket show={basketShow} />
      </div>
      <div
        style={{
          ...position({ x: 660, y: 545, width: 300, height: 70 }),
          ...center,
          borderRadius: 14,
          background: blue,
          color: "#fff",
          fontFamily: mono,
          fontSize: 38,
          fontVariantLigatures: "none",
          opacity: note,
          transform: `rotate(-3deg) scale(${0.94 + 0.06 * note})`,
        }}
      >
        shelfCodes
      </div>
      <DashedFrame rect={target} color={violet} opacity={wish} />
      <Tag rect={{ ...tag, x: 1292, y: 475 }} opacity={0.35 * wish} />
      <DashedFrame
        rect={{ x: 817, y: 372, width: 126, height: 128 }}
        color={pink}
        opacity={frameIn}
      />
      <div
        style={{
          ...position({ x: 1720, y: 330, width: 200, height: 260 }),
          ...center,
          color: pink,
          fontFamily: japanese,
          fontSize: 220,
          fontWeight: 700,
          opacity: question,
          transform: `scale(${0.94 + 0.06 * question})`,
        }}
      >
        ?
      </div>
    </div>
  );
}
