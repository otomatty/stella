// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域。物はすべて机の天板 y 640 より上)
// 0 「この袋には、中身に合わせて変わる札が付いています。」袋の下半分に、紫の枠で空欄の札が出る。
// 1 「本を入れると、札は本の種類になります。」左の本が袋へ入って消え、札の中に青の「本」が出る。
// 2 「会員証を入れると、札は会員証の種類に替わります。」左から会員証が袋へ入る。
//   札の中が青の「会員証」に替わる。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 袋 [800,285,320,360]、札 [820,500,300,100] (袋の下半分に掛かる)。
// 1: 0 に本 (入り終えて不透明度 0)、札の中の青い札 [847,516,246,64]。
// 2: 会員証 (入り終えて不透明度 0)、札の中の青い札「会員証」。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Bag,
  BookItem,
  easeInOut,
  easeOut,
  lerp,
  MemberCard,
  Stage,
  TagCard,
  useBeatProgress,
} from "./bag-parts";

const leftBook = { x: 380, y: 300, width: 180, height: 240 };
const leftCard = { x: 360, y: 340, width: 260, height: 170 };
const tag = { x: 820, y: 500, width: 300, height: 100 };
const bagCenter = { x: 960, y: 450 };

export default function BagTagStory({ beats }: MotionProps) {
  const progress = useBeatProgress(beats, [1.6, 2.0, 2.4]);
  const tagIn = easeOut(progress(0, 0.3, 0.5));
  const bookIn = easeInOut(progress(1, 0, 0.7));
  const chipBook = easeOut(progress(1, 0.7, 0.3)) * (1 - easeOut(progress(2, 0.9, 0.3)));
  const cardIn = easeInOut(progress(2, 0.2, 0.7));
  const chipMember = easeOut(progress(2, 0.9, 0.3));

  // 本は左から袋へ入る。入りきると袋の陰に隠れる。
  const bookX = lerp(leftBook.x, bagCenter.x - 90, bookIn);
  const bookScale = lerp(1, 0.45, bookIn);
  const bookVisible = 1 - Math.max(0, (bookIn - 0.8) / 0.2);
  const cardX = lerp(leftCard.x, bagCenter.x - 130, cardIn);
  const cardScale = lerp(1, 0.45, cardIn);
  const cardVisible = 1 - Math.max(0, (cardIn - 0.8) / 0.2);
  const cardShow = easeOut(progress(2, 0, 0.3));
  return (
    <Stage>
      <Bag />
      {bookVisible > 0 ? (
        <BookItem
          opacity={bookVisible}
          rect={{
            x: bookX,
            y: lerp(leftBook.y, 330, bookIn),
            width: leftBook.width * bookScale,
            height: leftBook.height * bookScale,
          }}
        />
      ) : null}
      {cardShow > 0 && cardVisible > 0 ? (
        <MemberCard
          rect={{
            x: cardX,
            y: lerp(leftCard.y, 360, cardIn),
            width: leftCard.width * cardScale,
            height: leftCard.height * cardScale,
          }}
          opacity={cardShow * cardVisible}
        />
      ) : null}
      <TagCard rect={tag} show={tagIn} chipBook={chipBook} chipMember={chipMember} />
    </Stage>
  );
}
