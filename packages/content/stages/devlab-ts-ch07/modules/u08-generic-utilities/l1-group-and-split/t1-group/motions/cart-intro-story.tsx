// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域。物はすべて机の天板 y 640 より上)
// 0 「町の図書室の受付に、返却カートがあります。」左に返却カートが降りてきて、本が 3 冊並ぶ。
// 1 「カートの本は、絵本と小説が混ざっています。」本 3 冊をまとめてピンクの枠で囲む。
// 2 「返却された本を、ジャンルごとの棚にまとめたいと思います。」
//   右に仕分け棚が出る。見出し「絵本」「小説」と、薄い本がピンクの破線の枠の段に入る。
// 3 「ジャンルごとの本の束を持つには、どう書けばよいでしょうか。」カートと棚の間にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: カート [100,500,520,44] (天板)、本 [160,350,100,150]・[300,350,100,150]・[440,350,100,150]。
// 1: 0 に枠 [140,330,420,190]。
// 2: 1 に仕分け棚 [1000,330,760,310]、見出し [1020,344,340,56]・[1400,344,340,56]、
//    薄い本 [1040,470,100,150]・[1170,470,100,150]・[1420,470,100,150]、破線の枠 [1006,406,368,222]・[1386,406,368,222]。
// 3: 2 に「?」 [700,300,160,160]。

import { interpolate } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  BookItem,
  Cart,
  center,
  clamp,
  easeInOut,
  easeOut,
  Heading,
  japanese,
  PinkFrame,
  pink,
  position,
  ShelfBody,
  Stage,
  slotA,
  slotB,
  useBeatProgress,
} from "./shelf-parts";

export default function CartIntroStory({ beats }: MotionProps) {
  const progress = useBeatProgress(beats, [2.2, 2.0, 3.6, 3.0]);
  const cartIn = easeOut(progress(0, 0, 0.5));
  const booksIn = easeInOut(progress(0, 0.5, 0.6));
  const frame = easeOut(progress(1, 0.2, 0.4));
  const shelfIn = easeOut(progress(2, 0, 0.5));
  const ghost = easeOut(progress(2, 1.0, 0.5)) * 0.4;
  const frames = easeOut(progress(2, 1.8, 0.4));
  const question = easeOut(progress(3, 0, 0.4));
  const drop = 60 * (1 - cartIn);
  const rise = 40 * (1 - booksIn);

  return (
    <Stage>
      <div style={{ position: "absolute", left: 0, top: -drop, width: 1920, height: 1080 }}>
        <Cart opacity={cartIn} />
      </div>
      <BookItem x={160} y={350 - rise} label="絵本" opacity={booksIn} />
      <BookItem x={300} y={350 - rise} label="小説" opacity={booksIn} />
      <BookItem x={440} y={350 - rise} label="絵本" opacity={booksIn} />
      <PinkFrame rect={{ x: 160, y: 350, width: 380, height: 150 }} padding={20} opacity={frame} />
      <ShelfBody show={shelfIn} />
      <Heading
        rect={{ x: slotA.x, y: 344, width: 340, height: 56 }}
        label="絵本"
        opacity={shelfIn}
      />
      <Heading
        rect={{ x: slotB.x, y: 344, width: 340, height: 56 }}
        label="小説"
        opacity={shelfIn}
      />
      <BookItem x={1040} y={470} label="絵本" opacity={ghost} />
      <BookItem x={1170} y={470} label="絵本" opacity={ghost} />
      <BookItem x={1420} y={470} label="小説" opacity={ghost} />
      <PinkFrame rect={slotA} padding={14} opacity={frames} dashed />
      <PinkFrame rect={slotB} padding={14} opacity={frames} dashed />
      <div
        style={{
          ...position({ x: 700, y: 300, width: 160, height: 160 }),
          ...center,
          borderRadius: 40,
          background: "rgba(255,255,255,0.92)",
          color: pink,
          fontFamily: japanese,
          fontSize: 140,
          fontWeight: 700,
          opacity: question,
          transform: `scale(${interpolate(question, [0, 1], [0.9, 1], clamp)})`,
        }}
      >
        ?
      </div>
    </Stage>
  );
}
