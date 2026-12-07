// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域。物はすべて机の天板 y 640 より上)
// 0 「この袋には、中身に合わせて変わる札が付いています。」袋の下半分に、紫の枠で空欄の札が出る。
// 1 「本を入れると、札は本の種類になります。」左の本が袋へ入って消え、札の中に青の「本」が出る。
// 2 「取り出すと、元の本のまま出てきます。」袋の右に本が出て、ピンクの枠で囲む。
// 3 「会員証を入れると、札は会員証の種類に替わります。」右の本が消え、左から会員証が袋へ入る。
//   札の中が青の「会員証」に替わる。
// 4 「袋そのものは同じで、札だけが替わります。」袋全体と札の欄をピンクの枠で順に囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 袋 [800,285,320,360]、札 [820,500,300,100] (袋の下半分に掛かる)。
// 1: 0 に本 (入り終えて不透明度 0)、札の中の青い札 [847,516,246,64]。
// 2: 1 に右の本 [1380,300,180,240]、枠 [1370,290,200,260]。
// 3: 右の本は不透明度 0、会員証 (入り終えて不透明度 0)、札の中の青い札「会員証」。
// 4: 袋の枠 [790,275,340,380]、札の欄の枠 [837,506,266,84]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Bag,
  BookItem,
  bagRect,
  easeInOut,
  easeOut,
  lerp,
  MemberCard,
  PinkFrame,
  Stage,
  TagCard,
  useBeatProgress,
} from "./bag-parts";

const leftBook = { x: 380, y: 300, width: 180, height: 240 };
const leftCard = { x: 360, y: 340, width: 260, height: 170 };
const rightBook = { x: 1380, y: 300, width: 180, height: 240 };
const tag = { x: 820, y: 500, width: 300, height: 100 };
const chipRect = { x: 847, y: 516, width: 246, height: 64 };
const bagCenter = { x: 960, y: 450 };

export default function BagTagStory({ beats }: MotionProps) {
  const progress = useBeatProgress(beats, [1.6, 2.0, 1.6, 2.4, 1.6]);
  const tagIn = easeOut(progress(0, 0.3, 0.5));
  const bookIn = easeInOut(progress(1, 0, 0.7));
  const chipBook = easeOut(progress(1, 0.7, 0.3)) * (1 - easeOut(progress(3, 0.9, 0.3)));
  const bookOut = easeInOut(progress(2, 0, 0.7));
  const bookGone = easeOut(progress(3, 0, 0.3));
  const cardIn = easeInOut(progress(3, 0.2, 0.7));
  const chipMember = easeOut(progress(3, 0.9, 0.3));
  const bagFrame = easeOut(progress(4, 0, 0.3)) * (1 - easeOut(progress(4, 0.9, 0.2)));
  const chipFrame = easeOut(progress(4, 1.0, 0.3));
  const outFrame = easeOut(progress(2, 0.7, 0.3)) * (1 - bookGone);

  // 本は左から袋へ入る。入りきると袋の陰に隠れる。
  const bookX = lerp(leftBook.x, bagCenter.x - 90, bookIn);
  const bookScale = lerp(1, 0.45, bookIn);
  const bookVisible = 1 - Math.max(0, (bookIn - 0.8) / 0.2);
  const cardX = lerp(leftCard.x, bagCenter.x - 130, cardIn);
  const cardScale = lerp(1, 0.45, cardIn);
  const cardVisible = 1 - Math.max(0, (cardIn - 0.8) / 0.2);
  const cardShow = easeOut(progress(3, 0, 0.3));
  // 取り出した本は袋の上から右へ出る。
  const outX = lerp(bagCenter.x - 40, rightBook.x, bookOut);
  const outY = lerp(320, rightBook.y, bookOut);
  const outScale = lerp(0.45, 1, bookOut);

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
      {bookOut > 0 ? (
        <BookItem
          rect={{
            x: outX,
            y: outY,
            width: rightBook.width * outScale,
            height: rightBook.height * outScale,
          }}
          opacity={1 - bookGone}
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
      <PinkFrame rect={{ x: 1380, y: 300, width: 180, height: 240 }} opacity={outFrame} />
      <PinkFrame rect={bagRect} padding={12} opacity={bagFrame} />
      <PinkFrame rect={chipRect} padding={10} opacity={chipFrame} />
    </Stage>
  );
}
