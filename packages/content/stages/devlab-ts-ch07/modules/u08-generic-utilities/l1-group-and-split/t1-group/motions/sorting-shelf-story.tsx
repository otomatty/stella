// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域。物はすべて机の天板 y 640 より上)
// 0 「この仕分け棚には、並べる物の札が付いています。」棚の上に、紫の枠の札 (青の「本」) が出る。
// 1 「棚の段には、ジャンルの見出しが付いています。」2 つの見出しをピンクの枠で順に囲む。
// 2 「カートの本を、1 冊ずつ手に取ります。」カートの左の絵本が持ち上がる。
// 3 「本のジャンルと同じ見出しの段へ、入れていきます。」
//   絵本が「絵本」の段へ入る。続けて小説が「小説」の段、もう 1 冊の絵本が「絵本」の段へ入る。
// 4 「同じジャンルの本は、同じ段に並びます。」「絵本」の段の 2 冊と「小説」の段の 1 冊を、ピンクの枠で順に囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 棚 [1000,330,760,310]、見出し [1020,344,340,56]・[1400,344,340,56]、カートの本 [160,350,100,150]・[300,350,100,150]・[440,350,100,150]、
//    札 [1220,226,320,96]。
// 1: 0 に見出しの枠 [1010,334,360,76] (「絵本」)、続けて [1390,334,360,76] (「小説」)。
// 2: 1 の枠は消え、左の絵本は [160,250,100,150] へ持ち上がる。
// 3: 絵本 [1040,470,100,150]・[1170,470,100,150]、小説 [1420,470,100,150]。カートに本は残らない。
// 4: 3 に枠 [1026,426,308,196] (絵本の段の 2 冊)、続けて [1406,426,108,196] (小説の段)。

import {
  BookItem,
  Cart,
  Heading,
  KindTag,
  easeInOut,
  easeOut,
  lerp,
  PinkFrame,
  ShelfBody,
  Stage,
  slotA,
  slotB,
  useBeatProgress,
  midGrey,
  position,
} from "./shelf-parts";
import type { MotionProps } from "../../../../../../../remotion/motions";

const restY = 350;
const flyY = 70;
const slotY = 470;

/** 本は持ち上がり、棚の上を横へ運ばれ、段へ降りる。 */
function bookPosition(from: number, toX: number, lift: number, carry: number, drop: number) {
  return {
    x: lerp(from, toX, carry),
    y: lerp(lerp(restY, flyY, lift), slotY, drop),
  };
}

export default function SortingShelfStory({ beats }: MotionProps) {
  const progress = useBeatProgress(beats, [2.4, 3.0, 2.0, 7.0, 3.4]);
  const tag = easeOut(progress(0, 0.3, 0.5));
  const headA = easeOut(progress(1, 0.2, 0.3)) * (1 - easeOut(progress(1, 1.4, 0.2)));
  const headB = easeOut(progress(1, 1.5, 0.3)) * (1 - easeOut(progress(2, 0, 0.2)));
  const lift1 = easeInOut(progress(2, 0.3, 0.8));

  // 1 冊目: 持ち上げは 2 文目、運ぶ・降ろすは 3 文目の頭。
  const carry1 = easeInOut(progress(3, 0, 0.8));
  const drop1 = easeInOut(progress(3, 0.8, 0.5));
  // 2 冊目 (小説)、3 冊目 (絵本)。
  const lift2 = easeInOut(progress(3, 1.8, 0.5));
  const carry2 = easeInOut(progress(3, 2.3, 0.7));
  const drop2 = easeInOut(progress(3, 3.0, 0.4));
  const lift3 = easeInOut(progress(3, 3.6, 0.5));
  const carry3 = easeInOut(progress(3, 4.1, 0.7));
  const drop3 = easeInOut(progress(3, 4.8, 0.4));

  const frameA = easeOut(progress(4, 0.3, 0.3)) * (1 - easeOut(progress(4, 1.5, 0.2)));
  const frameB = easeOut(progress(4, 1.8, 0.3));

  const p1 = bookPosition(160, 1040, lift1, carry1, drop1);
  const p2 = bookPosition(300, 1420, lift2, carry2, drop2);
  const p3 = bookPosition(440, 1170, lift3, carry3, drop3);

  return (
    <Stage>
      <Cart />
      <ShelfBody show={1} />
      <div
        style={{
          ...position({ x: 1262, y: 318, width: 6, height: 14 }),
          background: midGrey,
          opacity: tag,
        }}
      />
      <div
        style={{
          ...position({ x: 1492, y: 318, width: 6, height: 14 }),
          background: midGrey,
          opacity: tag,
        }}
      />
      <KindTag rect={{ x: 1220, y: 226, width: 320, height: 96 }} show={tag} />
      <Heading rect={{ x: slotA.x, y: 344, width: 340, height: 56 }} label="絵本" />
      <Heading rect={{ x: slotB.x, y: 344, width: 340, height: 56 }} label="小説" />
      <BookItem x={p1.x} y={p1.y} label="絵本" />
      <BookItem x={p2.x} y={p2.y} label="小説" />
      <BookItem x={p3.x} y={p3.y} label="絵本" />
      <PinkFrame
        rect={{ x: slotA.x, y: 344, width: 340, height: 56 }}
        padding={10}
        opacity={headA}
      />
      <PinkFrame
        rect={{ x: slotB.x, y: 344, width: 340, height: 56 }}
        padding={10}
        opacity={headB}
      />
      <PinkFrame
        rect={{ x: 1040, y: 470, width: 230, height: 150 }}
        padding={16}
        opacity={frameA}
      />
      <PinkFrame
        rect={{ x: 1420, y: 470, width: 100, height: 150 }}
        padding={16}
        opacity={frameB}
      />
    </Stage>
  );
}
