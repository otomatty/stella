// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域。物はすべて机の天板 y 640 より上)
// 0 「町の図書室の受付に、本が一冊あります。」左に本が出る。
// 1 「その本に、貸出中と書いた札を付けます。」本の右に「貸出中」の札が出る。
// 2 「本と札を、一組にして返します。」
//   矢印が右へ伸び、右にピンクの破線の枠と、その中に薄い本と薄い札が並んで出る。
// 3 「本は本の型のまま、札の文字は文字列の型のまま扱いたいと思います。」
//   薄い本の下に青の「本」、薄い札の下に灰色の「文字列」の欄が出る。
// 4 「型の違う二つの値を、それぞれの型のまま組にするには、どう書けばよいでしょうか。」枠の上にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 本 [300,200,180,240]。
// 1: 0 に札 [560,260,240,120]。
// 2: 1 に矢印 [840,310,280,40]、破線の枠 [1140,180,540,400]、薄い本 [1200,215,180,240]、薄い札 [1450,275,190,110]。
// 3: 2 に「本」の欄 [1200,495,180,56]、「文字列」の欄 [1450,495,190,56]。
// 4: 3 に「?」 [1330,30,160,160]。

import { interpolate } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  BookItem,
  blue,
  center,
  clamp,
  darkGrey,
  easeOut,
  HArrow,
  japanese,
  PinkFrame,
  pink,
  position,
  Stage,
  TypeChip,
  useBeatProgress,
} from "./pair-parts";

const book = { x: 300, y: 200, width: 180, height: 240 };
const tagCard = { x: 560, y: 260, width: 240, height: 120 };
const ghostBook = { x: 1200, y: 215, width: 180, height: 240 };
const ghostTag = { x: 1450, y: 275, width: 190, height: 110 };

function TagCard({ rect, opacity }: { rect: typeof tagCard; opacity: number }) {
  return (
    <div
      style={{
        ...position(rect),
        ...center,
        boxSizing: "border-box",
        background: "#fff",
        border: `5px solid ${darkGrey}`,
        borderRadius: 22,
        boxShadow: "0 8px 20px rgba(14,14,16,0.18)",
        color: darkGrey,
        fontFamily: japanese,
        fontSize: rect.width > 200 ? 46 : 40,
        fontWeight: 700,
        opacity,
      }}
    >
      貸出中
    </div>
  );
}

export default function ShelfIntroStory({ beats }: MotionProps) {
  const progress = useBeatProgress(beats, [1.8, 2.2, 2.6, 3.4, 3.6]);
  const bookIn = easeOut(progress(0, 0, 0.5));
  const tagIn = easeOut(progress(1, 0.2, 0.5));
  const arrow = easeOut(progress(2, 0, 0.6));
  const result = easeOut(progress(2, 0.8, 0.5));
  const types = easeOut(progress(3, 0.6, 0.5));
  const question = easeOut(progress(4, 0, 0.4));

  return (
    <Stage>
      <BookItem rect={book} opacity={bookIn} />
      <TagCard rect={tagCard} opacity={tagIn} />
      <svg width={1920} height={960} style={{ position: "absolute", left: 0, top: 0 }}>
        <title>本と札を組にする</title>
        <HArrow x1={840} x2={1120} y={330} draw={arrow} />
      </svg>
      <BookItem rect={ghostBook} opacity={0.55 * result} />
      <TagCard rect={ghostTag} opacity={0.55 * result} />
      <PinkFrame rect={{ x: 1150, y: 190, width: 520, height: 380 }} opacity={result} dashed />
      <TypeChip
        rect={{ x: 1200, y: 495, width: 180, height: 56 }}
        label="本"
        color={blue}
        fontSize={34}
        family={japanese}
        opacity={types}
      />
      <TypeChip
        rect={{ x: 1450, y: 495, width: 190, height: 56 }}
        label="文字列"
        color={darkGrey}
        fontSize={34}
        family={japanese}
        opacity={types}
      />
      <div
        style={{
          ...position({ x: 1330, y: 30, width: 160, height: 160 }),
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
