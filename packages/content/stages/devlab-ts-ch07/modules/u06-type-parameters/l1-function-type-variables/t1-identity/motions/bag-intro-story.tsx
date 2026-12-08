// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域。物はすべて机の天板 y 640 より上)
// 0 「町の図書室の受付に、貸出袋があります。」貸出袋が上から降りてくる。
// 1 「袋には、本も会員証も入れます。」左に本、続けて会員証が出る。
// 2 「どちらも、取り出したときに元の種類のまま扱いたいと思います。」
//   左の 2 つから袋へ矢印が伸び、袋から右へ矢印が伸びて、右に薄い本と会員証がピンクの破線の枠で出る。
// 3 「入れたものと同じ型で返す関数は、どう書けばよいでしょうか。」袋の上にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 貸出袋 [800,285,320,360]。
// 1: 0 に本 [380,190,180,240]、会員証 [360,470,260,170]。
// 2: 1 に矢印 [650,450,140,40]・[1130,450,190,40]、右の本 [1380,190,180,240]・会員証 [1360,470,260,170]、
//    破線の枠 [1320,170,340,490]。
// 3: 2 に「?」 [880,120,160,160]。

import { interpolate } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Bag,
  BookItem,
  bagRect,
  center,
  clamp,
  easeOut,
  HArrow,
  japanese,
  MemberCard,
  PinkFrame,
  pink,
  position,
  Stage,
  useBeatProgress,
} from "./bag-parts";

const leftBook = { x: 380, y: 190, width: 180, height: 240 };
const leftCard = { x: 360, y: 470, width: 260, height: 170 };
const rightBook = { x: 1380, y: 190, width: 180, height: 240 };
const rightCard = { x: 1360, y: 470, width: 260, height: 170 };

export default function BagIntroStory({ beats }: MotionProps) {
  const progress = useBeatProgress(beats, [1.6, 2.0, 2.4, 1.2]);
  const bag = easeOut(progress(0, 0, 0.5));
  const book = easeOut(progress(1, 0, 0.4));
  const card = easeOut(progress(1, 0.7, 0.4));
  const arrowIn = easeOut(progress(2, 0, 0.5));
  const arrowOut = easeOut(progress(2, 0.5, 0.5));
  const result = easeOut(progress(2, 1.0, 0.5));
  const question = easeOut(progress(3, 0, 0.4));
  const drop = 70 * (1 - bag);

  return (
    <Stage>
      <Bag rect={{ ...bagRect, y: bagRect.y - drop }} opacity={Math.min(1, bag * 3)} />
      <BookItem rect={leftBook} opacity={book} />
      <MemberCard rect={leftCard} opacity={card} />
      <svg width={1920} height={960} style={{ position: "absolute", left: 0, top: 0 }}>
        <title>袋への出し入れ</title>
        <HArrow x1={650} x2={790} y={470} draw={arrowIn} />
        <HArrow x1={1130} x2={1320} y={470} draw={arrowOut} />
      </svg>
      <BookItem rect={rightBook} opacity={0.55 * result} />
      <MemberCard rect={rightCard} opacity={0.55 * result} />
      <PinkFrame rect={{ x: 1340, y: 190, width: 300, height: 470 }} opacity={result} dashed />
      <div
        style={{
          ...position({ x: 880, y: 120, width: 160, height: 160 }),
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
