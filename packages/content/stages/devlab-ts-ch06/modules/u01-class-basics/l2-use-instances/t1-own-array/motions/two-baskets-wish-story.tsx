// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「返却窓口に、返却かごを二つ置きます。」かごが 2 つ出て、青の付箋 first と紫の付箋 second が貼られる。
// 1 「一つ目のかごにだけ、棚番号 B2 を入れたいと思います。」左のかごに、札「B2」が薄く入る。
// 2 「二つ目のかごは、空のままにしておきます。」右のかごの札が入る位置に、ピンクの破線の枠。
// 3 「かごごとの一覧は、どう用意すればよいでしょうか。」右端にピンクの「?」。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 左のかご [480,518,400,127]、右のかご [1000,518,400,127] (下端は天板の上端 645)。
//    青の付箋 [565,568,230,54]、紫の付箋 [1085,568,230,54]。
// 1: 0 に 札「B2」 [637,433,85,131] (左のかごの中。下の 46px は手前の面に隠れる。不透明度 0.35)。
// 2: 1 に ピンクの破線の枠 [1145,424,110,100] (右のかごの札が入る位置)。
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

const leftBasket: Rect = { x: 480, y: 518, width: 400, height: 127 };
const rightBasket: Rect = { x: 1000, y: 518, width: 400, height: 127 };
const tag: Rect = { x: 637, y: 433, width: 85, height: 131 };
const emptyFrame: Rect = { x: 1145, y: 424, width: 110, height: 100 };
const weave = "#B9B9C4";
const rim = "#C6C6CE";

function position({ x, y, width, height }: Rect) {
  return { position: "absolute", left: x, top: y, width, height } as const;
}

function Tag({ rect, opacity }: { rect: Rect; opacity: number }) {
  return (
    <div style={{ opacity }}>
      <Img src={seatTag} alt="" style={position(rect)} />
      <div
        style={{
          ...position({ x: rect.x + 8, y: rect.y + 11, width: 68, height: 77 }),
          ...center,
          color: ink,
          fontFamily: mono,
          fontSize: 38,
          fontVariantLigatures: "none",
        }}
      >
        B2
      </div>
    </div>
  );
}

function Basket({ rect, show, id }: { rect: Rect; show: number; id: string }) {
  // 上が広く下が狭い台形。縁は太い帯、編み目は濃い灰の線。520×165 の図を縮めて使う。
  const body = "M 8 8 H 512 L 468 160 H 52 Z";
  return (
    <svg
      width={rect.width}
      height={rect.height}
      viewBox="0 0 520 165"
      style={{
        ...position(rect),
        opacity: show,
        transform: `scale(${0.94 + 0.06 * show})`,
        transformOrigin: "50% 100%",
      }}
    >
      <defs>
        <clipPath id={id}>
          <path d={body} />
        </clipPath>
      </defs>
      <path d={body} fill={grey} stroke={grey} strokeWidth={10} strokeLinejoin="round" />
      <g clipPath={`url(#${id})`} stroke={weave} strokeWidth={5}>
        {[62, 100, 138].map((y) => (
          <line key={y} x1={0} x2={520} y1={y} y2={y} />
        ))}
        {[90, 175, 260, 345, 430].map((x) => (
          <line key={x} x1={x} x2={x} y1={0} y2={165} />
        ))}
      </g>
      <rect x={0} y={0} width={520} height={36} rx={14} fill={rim} />
    </svg>
  );
}

function Note({
  rect,
  color,
  label,
  show,
}: {
  rect: Rect;
  color: string;
  label: string;
  show: number;
}) {
  return (
    <div
      style={{
        ...position(rect),
        ...center,
        borderRadius: 14,
        background: color,
        color: "#fff",
        fontFamily: mono,
        fontSize: 32,
        fontVariantLigatures: "none",
        opacity: show,
        transform: `rotate(-3deg) scale(${0.94 + 0.06 * show})`,
      }}
    >
      {label}
    </div>
  );
}

export default function TwoBasketsWishStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [2.0, 1.5, 1.2, 1.2]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);

  const baskets = easeOut(progress(0, 0, 0.4));
  const notes = easeOut(progress(0, 0.8, 0.4));
  const wish = easeOut(progress(1, 0, 0.4));
  const frameIn = progress(2, 0, 0.4);
  const question = easeOut(progress(3, 0, 0.4));

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      <Tag rect={tag} opacity={0.35 * wish} />
      <Basket rect={leftBasket} show={baskets} id="basket-first" />
      <Basket rect={rightBasket} show={baskets} id="basket-second" />
      <Note
        rect={{ x: 565, y: 568, width: 230, height: 54 }}
        color={blue}
        label="first"
        show={notes}
      />
      <Note
        rect={{ x: 1085, y: 568, width: 230, height: 54 }}
        color={violet}
        label="second"
        show={notes}
      />
      <div
        style={{
          ...position(emptyFrame),
          border: `4px dashed ${pink}`,
          borderRadius: 14,
          boxSizing: "border-box",
          opacity: frameIn,
        }}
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
