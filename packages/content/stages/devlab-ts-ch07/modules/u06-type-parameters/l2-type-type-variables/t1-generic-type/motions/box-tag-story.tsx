// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域。物はすべて机の天板 y 640 より上)
// 0 「この箱の外には、中身に合わせて変わる札が付いています。」箱の前に、紫の枠で空欄の札が出る。
// 1 「本を入れると、札は本になります。」左の本が箱へ入り、札の欄に青の「本」が出る。
// 2 「取り出すと、中身は元の本のままです。」箱の右に本が出て、ピンクの枠で囲む。
// 3 「日数カードを入れると、札は日数に替わります。」右の本が消え、左から日数カードが箱へ入る。
//   札の欄が灰色の「日数」に替わる。
// 4 「箱は同じで、外の札だけが替わります。」箱全体と札の欄をピンクの枠で順に囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 箱 [740,340,440,300]、札 [810,490,300,100]。
// 1: 0 に本 [870,230,180,240] (箱の口から上が見える)、札の欄の青い「本」 [938,506,150,64]。
// 2: 1 に右の本 [1380,300,180,240]、枠 [1370,290,200,260]。本は箱の中から消える。
// 3: 右の本は不透明度 0、日数カード [860,270,200,131] (箱の口から上が見える)、札の欄の灰色の「日数」。
// 4: 箱の枠 [726,326,468,328]、札の欄の枠 [930,498,166,80]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  BookItem,
  BoxBack,
  BoxFront,
  BoxTag,
  DaysCard,
  easeInOut,
  easeOut,
  lerp,
  PinkFrame,
  Stage,
  useBeatProgress,
} from "./pouch-parts";

const box = { x: 740, y: 340, width: 440, height: 300 };
const tag = { x: 810, y: 490, width: 300, height: 100 };
const chipRect = { x: 938, y: 506, width: 150, height: 64 };

export default function BoxTagStory({ beats }: MotionProps) {
  const progress = useBeatProgress(beats, [2.8, 2.0, 2.4, 3.0, 2.2]);
  const tagIn = easeOut(progress(0, 0.3, 0.5));
  const bookIn = easeInOut(progress(1, 0, 0.7));
  const chipBook = easeOut(progress(1, 0.7, 0.3)) * (1 - easeOut(progress(3, 0.9, 0.3)));
  const bookOut = easeInOut(progress(2, 0, 0.7));
  const bookGone = easeOut(progress(3, 0, 0.3));
  const cardIn = easeInOut(progress(3, 0.2, 0.7));
  const chipDays = easeOut(progress(3, 0.9, 0.3));
  const boxFrame = easeOut(progress(4, 0, 0.3)) * (1 - easeOut(progress(4, 0.9, 0.2)));
  const chipFrame = easeOut(progress(4, 1.0, 0.3));
  const outFrame = easeOut(progress(2, 0.7, 0.3)) * (1 - bookGone);

  // 本は左から箱の口へ入り、口から上が見える。取り出すと右へ移る (箱の前の板の後ろを通る)。
  const bookX = bookOut > 0 ? lerp(870, 1380, bookOut) : lerp(340, 870, bookIn);
  const bookY = bookOut > 0 ? lerp(230, 300, bookOut) : lerp(300, 230, bookIn);
  const cardX = lerp(340, 860, cardIn);
  const cardY = lerp(330, 270, cardIn);
  const cardShow = easeOut(progress(3, 0, 0.3));
  const bookShow = Math.min(1, bookIn * 3) * (1 - bookGone);

  return (
    <Stage>
      <BoxBack rect={box} />
      {bookShow > 0 ? (
        <BookItem rect={{ x: bookX, y: bookY, width: 180, height: 240 }} opacity={bookShow} />
      ) : null}
      {cardShow > 0 ? (
        <DaysCard rect={{ x: cardX, y: cardY, width: 200, height: 131 }} opacity={cardShow} />
      ) : null}
      <BoxFront rect={box} />
      <BoxTag rect={tag} show={tagIn} chipBook={chipBook} chipDays={chipDays} />
      <PinkFrame rect={{ x: 1380, y: 300, width: 180, height: 240 }} opacity={outFrame} />
      <PinkFrame rect={box} padding={14} opacity={boxFrame} />
      <PinkFrame rect={chipRect} padding={8} opacity={chipFrame} />
    </Stage>
  );
}
