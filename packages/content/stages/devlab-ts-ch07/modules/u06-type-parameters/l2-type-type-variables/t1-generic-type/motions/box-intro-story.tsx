// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域。物はすべて机の天板 y 640 より上)
// 0 「町の図書室の受付に、預かり箱があります。」左に預かり箱が上から降りてくる。
// 1 「ある日は本を入れ、ある日は日数カードを入れます。」本が左の箱へ入る。続けて右の上に日数カードが出る。
// 2 「本を入れた箱も、日数カードを入れた箱も、同じ形の箱として作りたいと思います。」
//   右に同じ形の箱が出て、日数カードが入る。2 つの箱をピンクの破線の枠で囲む。
// 3 「中に入れる物の型を、箱の型に決めさせるには、どう書けばよいでしょうか。」2 つの箱の間にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 左の箱 [420,340,440,300]。
// 1: 0 に本 [550,230,180,240] (箱の口から上が見える)、日数カード [1180,110,200,131]。
// 2: 1 に右の箱 [1060,340,440,300]、日数カードは [1180,270,200,131] へ降りて口から上が見える、
//    破線の枠 [406,201,468,453]・[1046,201,468,453]。
// 3: 2 に「?」 [880,330,160,160]。

import { interpolate } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  BookItem,
  BoxBack,
  BoxFront,
  center,
  clamp,
  DaysCard,
  easeInOut,
  easeOut,
  japanese,
  PinkFrame,
  pink,
  position,
  Stage,
  useBeatProgress,
} from "./pouch-parts";

const boxA = { x: 420, y: 340, width: 440, height: 300 };
const boxB = { x: 1060, y: 340, width: 440, height: 300 };

export default function BoxIntroStory({ beats }: MotionProps) {
  const progress = useBeatProgress(beats, [1.8, 2.8, 3.6, 3.0]);
  const boxIn = easeOut(progress(0, 0, 0.5));
  const bookIn = easeInOut(progress(1, 0, 0.6));
  const cardShow = easeOut(progress(1, 1.4, 0.4));
  const boxBIn = easeOut(progress(2, 0, 0.4));
  const cardIn = easeInOut(progress(2, 0.5, 0.6));
  const frames = easeOut(progress(2, 1.6, 0.4));
  const question = easeOut(progress(3, 0, 0.4));
  const drop = 70 * (1 - boxIn);
  const rectA = { ...boxA, y: boxA.y - drop };

  const bookY = 100 + (230 - 100) * bookIn;
  const cardY = 110 + (270 - 110) * cardIn;

  return (
    <Stage>
      <BoxBack rect={rectA} opacity={Math.min(1, boxIn * 3)} />
      <BookItem
        rect={{ x: 550, y: bookY, width: 180, height: 240 }}
        opacity={Math.min(1, bookIn * 3)}
      />
      <BoxFront rect={rectA} opacity={Math.min(1, boxIn * 3)} />
      <BoxBack rect={boxB} opacity={boxBIn} />
      <DaysCard
        rect={{ x: 1180, y: cardY, width: 200, height: 131 }}
        opacity={Math.max(cardShow, cardIn)}
      />
      <BoxFront rect={boxB} opacity={boxBIn} />
      <PinkFrame rect={{ ...boxA, y: 215, height: 425 }} padding={14} opacity={frames} dashed />
      <PinkFrame rect={{ ...boxB, y: 215, height: 425 }} padding={14} opacity={frames} dashed />
      <div
        style={{
          ...position({ x: 880, y: 330, width: 160, height: 160 }),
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
