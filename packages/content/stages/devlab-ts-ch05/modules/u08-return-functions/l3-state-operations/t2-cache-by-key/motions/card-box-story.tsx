// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付に、幅を控えておくカード箱を置きます。」カード箱が出る。ラベルに青の `widths`。
// 1 「棚札が来たら、先にカード箱を探します。」左に棚札「C3」が出る。箱をピンクの枠で囲み、箱の上に看板「カードなし」。
// 2 「カードが無いときだけ定規で測り、幅をカードに控えます。」看板を消す。棚札の下に定規 (紫の付箋 calc) が出る。
//   カード「棚札:C3 / 4」が棚札の横にでき、箱の右半分の上へ動いて差し込まれる。箱の枠は消える。
// 3 「次に同じ棚札が来たら、カードの幅をそのまま使います。」定規と付箋を薄くする。箱のカードをピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: カード箱 [1180,165,630,480]、ラベル [1300,427,390,105]。
// 1: 0 に棚札 [140,250,300,190]、箱の枠 [1164,148,668,514]、看板 [1300,40,400,90]。
// 2: 棚札 [140,250,300,190]、定規 [100,480,520,72]、付箋 [180,530,200,84]、
//    差し込まれたカード [1530,100,260,260] (箱の上に見えるのは y 315 まで)。
// 3: 2 に定規と付箋を薄く、カードの枠 [1518,88,284,240]。

import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import cardBox from "../assets/art/card-box.png";
import desk from "../assets/art/reception-desk.png";
import ruler from "../assets/art/ruler.png";
import {
  blue,
  center,
  clamp,
  easeInOut,
  easeOut,
  ink,
  japanese,
  monoStyle,
  PinkFrame,
  paper,
  position,
  ShelfTag,
  Sign,
  violet,
} from "./card-box-parts";

const boxRect = { x: 1180, y: 165, width: 630, height: 480 };
const cardSize = { width: 260, height: 260 };
const cardFrom = { x: 560, y: 210 };
const cardTo = { x: 1530, y: 100 };
const boxTop = boxRect.y + 150;

export default function CardBoxStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // 短い音声でも動きが終わるように、文内の時刻をまとめて縮める。
  const time = beatClock(beats, [1.5, 1.2, 3.2, 1.5]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);

  const box = easeOut(progress(0, 0, 0.5));
  const tag = easeOut(progress(1, 0, 0.4));
  const boxFrame = progress(1, 0.5, 0.3) * (1 - progress(2, 0, 0.2));
  const noCard = easeOut(progress(1, 0.5, 0.4)) * (1 - progress(2, 0, 0.3));
  const rulerIn = easeOut(progress(2, 0.3, 0.4));
  const sticker = easeOut(progress(2, 0.6, 0.3));
  const cardIn = easeOut(progress(2, 1.0, 0.4));
  const move = easeInOut(progress(2, 1.6, 1.0));
  const fadeRuler = 1 - 0.65 * progress(3, 0, 0.4);
  const cardFrame = progress(3, 0, 0.4);

  const cardX = cardFrom.x + (cardTo.x - cardFrom.x) * move;
  const cardY = cardFrom.y + (cardTo.y - cardFrom.y) * move;
  // 箱に差し込むとき、箱の前面より下の部分は隠す (箱の右半分の上だけ)。
  const hidden = Math.max(0, cardY + cardSize.height - boxTop);
  const clip = hidden * interpolate(cardX, [1180, 1500], [0, 1], clamp);

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      <div style={{ opacity: box, transform: `translateY(${24 * (1 - box)}px)` }}>
        <Img src={cardBox} alt="" style={position(boxRect)} />
        <div
          style={{
            ...position({ x: 1300, y: 427, width: 390, height: 105 }),
            ...center,
            ...monoStyle,
            color: blue,
            fontSize: 64,
            fontWeight: 700,
          }}
        >
          widths
        </div>
      </div>
      <ShelfTag rect={{ x: 140, y: 250, width: 300, height: 190 }} opacity={tag} />
      <PinkFrame rect={{ x: 1164, y: 148, width: 668, height: 514 }} opacity={boxFrame} />
      <Sign rect={{ x: 1300, y: 40, width: 400, height: 90 }} opacity={noCard} fontSize={52}>
        カードなし
      </Sign>
      <Img
        src={ruler}
        alt=""
        style={{
          ...position({ x: 100, y: 480, width: 520, height: 72 }),
          opacity: rulerIn * fadeRuler,
          transform: `translateY(${20 * (1 - rulerIn)}px)`,
        }}
      />
      <div
        style={{
          ...position({ x: 180, y: 530, width: 200, height: 84 }),
          ...center,
          ...monoStyle,
          borderRadius: 14,
          background: violet,
          border: "4px solid #fff",
          boxShadow: "0 6px 14px rgba(14,14,16,0.3)",
          boxSizing: "border-box",
          color: "#fff",
          fontSize: 48,
          fontWeight: 700,
          opacity: sticker * fadeRuler,
          transform: `rotate(-3deg) scale(${0.9 + 0.1 * sticker})`,
        }}
      >
        calc
      </div>
      <div
        style={{
          ...position({ x: cardX, y: cardY, ...cardSize }),
          ...paper,
          opacity: cardIn,
          clipPath: `inset(0 0 ${clip}px 0)`,
        }}
      >
        <div
          style={{
            ...position({ x: 0, y: 24, width: cardSize.width, height: 44 }),
            ...center,
            color: ink,
            fontFamily: japanese,
            fontSize: 36,
            fontWeight: 700,
          }}
        >
          棚札:C3
        </div>
        <div
          style={{
            ...position({ x: 0, y: 92, width: cardSize.width, height: 100 }),
            ...center,
            ...monoStyle,
            color: ink,
            fontSize: 88,
            fontWeight: 700,
          }}
        >
          4
        </div>
      </div>
      <PinkFrame rect={{ x: 1518, y: 88, width: 284, height: 240 }} opacity={cardFrame} />
    </div>
  );
}
