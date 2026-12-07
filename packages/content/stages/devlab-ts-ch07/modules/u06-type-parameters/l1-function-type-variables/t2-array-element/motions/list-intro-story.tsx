// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域。物はすべて机の天板 y 640 より上)
// 0 「受付に、本の一覧と、会員番号の一覧があります。」左上に本が 3 冊、その下に会員番号の札が 3 枚並ぶ。
// 1 「どちらの一覧からも、先頭の 1 件を取り出します。」各一覧の先頭の 1 つをピンクの枠で囲む。
// 2 「その処理は、1 つにまとめたいと思います。」中央に「先頭を取り出す」の箱が出る。
//   二つの一覧から箱へ矢印が伸び、箱から右へ矢印が伸びて、右に薄い本と番号の札がピンクの破線の枠で出る。
// 3 「配列の要素の型を、そのまま戻り値に使うには、どう書けばよいでしょうか。」箱の上にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 「本の一覧」 [170,120,260,44]、本 [170,170,150,200]・[350,170,150,200]・[530,170,150,200]、
//    「会員番号の一覧」 [170,390,360,44]、札 [170,440,150,130]・[350,440,150,130]・[530,440,150,130]。
// 1: 0 に枠 [160,160,170,220]・[160,430,170,150]。
// 2: 1 に箱 [820,270,320,270]、矢印 [700,255,110,40]・[700,490,110,40]・[1150,255,130,40]・[1150,490,130,40]、
//    右の本 [1300,170,150,200]・札 [1300,440,150,130]、破線の枠 [1280,150,190,440]。
// 3: 2 に「?」 [900,100,140,140]。

import { interpolate } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  BookItem,
  center,
  clamp,
  easeOut,
  HArrow,
  japanese,
  NumberCard,
  PinkFrame,
  pink,
  position,
  Stage,
  useBeatProgress,
} from "./list-parts";

const bookX = [170, 350, 530];
const bookY = 170;
const cardY = 440;
const bookRect = (x: number) => ({ x, y: bookY, width: 150, height: 200 });
const cardRect = (x: number) => ({ x, y: cardY, width: 150, height: 130 });
const numbers = ["101", "102", "103"];

function Label({ y, children }: { y: number; children: string }) {
  return (
    <div
      style={{
        ...position({ x: 170, y, width: 420, height: 44 }),
        fontFamily: japanese,
        fontSize: 32,
        fontWeight: 700,
        lineHeight: "44px",
        color: "#0E0E10",
      }}
    >
      {children}
    </div>
  );
}

export default function ListIntroStory({ beats }: MotionProps) {
  const progress = useBeatProgress(beats, [1.8, 2.4, 2.6, 2.2]);
  const books = easeOut(progress(0, 0, 0.5));
  const cards = easeOut(progress(0, 0.6, 0.5));
  const frames = easeOut(progress(1, 0, 0.4));
  const box = easeOut(progress(2, 0, 0.5));
  const arrowIn = easeOut(progress(2, 0.5, 0.5));
  const arrowOut = easeOut(progress(2, 1.0, 0.5));
  const result = easeOut(progress(2, 1.5, 0.5));
  const question = easeOut(progress(3, 0, 0.4));

  return (
    <Stage>
      <Label y={120}>本の一覧</Label>
      <Label y={390}>会員番号の一覧</Label>
      {bookX.map((x) => (
        <BookItem key={x} rect={bookRect(x)} opacity={books} />
      ))}
      {bookX.map((x, index) => (
        <NumberCard key={x} rect={cardRect(x)} label={numbers[index]} opacity={cards} />
      ))}
      <PinkFrame rect={bookRect(170)} opacity={frames} />
      <PinkFrame rect={cardRect(170)} opacity={frames} />
      <div
        style={{
          ...position({ x: 820, y: 270, width: 320, height: 270 }),
          ...center,
          boxSizing: "border-box",
          borderRadius: 30,
          background: "#F1F1F4",
          border: "6px solid #C9C9D0",
          fontFamily: japanese,
          fontSize: 38,
          fontWeight: 700,
          color: "#0E0E10",
          opacity: box,
          transform: `scale(${interpolate(box, [0, 1], [0.94, 1], clamp)})`,
        }}
      >
        先頭を取り出す
      </div>
      <svg width={1920} height={960} style={{ position: "absolute", left: 0, top: 0 }}>
        <title>一覧から先頭を取り出す</title>
        <HArrow x1={700} x2={810} y={275} draw={arrowIn} />
        <HArrow x1={700} x2={810} y={510} draw={arrowIn} />
        <HArrow x1={1150} x2={1280} y={275} draw={arrowOut} />
        <HArrow x1={1150} x2={1280} y={510} draw={arrowOut} />
      </svg>
      <BookItem rect={bookRect(1300)} opacity={0.55 * result} />
      <NumberCard rect={cardRect(1300)} label="101" opacity={0.55 * result} />
      <PinkFrame
        rect={{ x: 1300, y: 170, width: 150, height: 400 }}
        padding={20}
        opacity={result}
        dashed
      />
      <div
        style={{
          ...position({ x: 900, y: 100, width: 140, height: 140 }),
          ...center,
          borderRadius: 36,
          background: "rgba(255,255,255,0.92)",
          color: pink,
          fontFamily: japanese,
          fontSize: 120,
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
