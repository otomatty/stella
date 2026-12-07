// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域。物はすべて机の天板 y 645 より上)
// 0 「蔵書の本には、ページ数の分かる本があります。」左の本と札「320ページ」、続けて中央の本と札「180ページ」が出る。
// 1 「ページ数が分からない本も、あります。」右の本が出て、破線の札「分からない」が付く。
// 2 「分からない本のページ数は、null で表します。」右の札が、灰色の札「null」に替わる。
// 3 「分からないときは、代わりの数を使いたいと思います。」右の札をピンクの枠で囲み、右へ矢印が伸びて、
//   ピンクの破線の札「100ページ」が出る。
// 4 「「ある型か null」を何度も書かずにまとめるには、どう書けばよいでしょうか。」本の上にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 左の本 [470,300,180,240]、札 [440,555,240,65]、中央の本 [870,300,180,240]、札 [840,555,240,65]。
// 1: 0 に右の本 [1270,300,180,240]、破線の札 [1240,555,240,65]。
// 2: 1 の札が「null」の札に替わる [1240,555,240,65]。
// 3: 2 に枠 [1230,545,260,85]、矢印 [1500,570,90,40]、「100ページ」の札 [1600,555,220,65]。
// 4: 3 に「?」 [880,120,160,160]。

import { interpolate } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  BookItem,
  center,
  clamp,
  easeOut,
  HArrow,
  ink,
  japanese,
  midGrey,
  mono,
  monoStyle,
  nullGrey,
  pink,
  type Rect,
  Stage,
  position,
  useBeatProgress,
} from "./or-none-parts";

const books = [
  {
    title: "星の庭",
    rect: { x: 470, y: 300, width: 180, height: 240 },
    tag: { x: 440, y: 555, width: 240, height: 65 },
  },
  {
    title: "月の本",
    rect: { x: 870, y: 300, width: 180, height: 240 },
    tag: { x: 840, y: 555, width: 240, height: 65 },
  },
  {
    title: "海の本",
    rect: { x: 1270, y: 300, width: 180, height: 240 },
    tag: { x: 1240, y: 555, width: 240, height: 65 },
  },
];

function PageTag({ rect, label, opacity }: { rect: Rect; label: string; opacity: number }) {
  return (
    <div
      style={{
        ...position(rect),
        ...center,
        boxSizing: "border-box",
        background: "#fff",
        border: `5px solid ${midGrey}`,
        borderRadius: 18,
        color: ink,
        fontFamily: japanese,
        fontSize: 36,
        fontWeight: 700,
        opacity,
      }}
    >
      {label}
    </div>
  );
}

export default function PagesUnknownStory({ beats }: MotionProps) {
  const progress = useBeatProgress(beats, [2.2, 1.8, 2.0, 2.4, 2.4]);
  const first = easeOut(progress(0, 0, 0.4));
  const second = easeOut(progress(0, 0.7, 0.4));
  const third = easeOut(progress(1, 0, 0.4));
  const unknownTag = easeOut(progress(1, 0.3, 0.4));
  const toNull = easeOut(progress(2, 0.3, 0.5));
  const frame = easeOut(progress(3, 0, 0.3));
  const arrow = easeOut(progress(3, 0.3, 0.5));
  const ghost = easeOut(progress(3, 0.7, 0.4));
  const question = easeOut(progress(4, 0, 0.4));
  const nullTag = books[2].tag;

  return (
    <Stage>
      <BookItem rect={books[0].rect} title={books[0].title} opacity={first} />
      <PageTag rect={books[0].tag} label="320ページ" opacity={first} />
      <BookItem rect={books[1].rect} title={books[1].title} opacity={second} />
      <PageTag rect={books[1].tag} label="180ページ" opacity={second} />
      <BookItem rect={books[2].rect} title={books[2].title} opacity={third} />
      <div
        style={{
          ...position(nullTag),
          ...center,
          boxSizing: "border-box",
          border: `5px dashed ${midGrey}`,
          borderRadius: 18,
          background: "#fff",
          color: nullGrey,
          fontFamily: japanese,
          fontSize: 32,
          fontWeight: 700,
          opacity: unknownTag * (1 - toNull),
        }}
      >
        分からない
      </div>
      <div
        style={{
          ...position(nullTag),
          ...center,
          borderRadius: 18,
          background: nullGrey,
          color: "#fff",
          fontFamily: mono,
          fontSize: 40,
          fontWeight: 700,
          ...monoStyle,
          opacity: toNull,
        }}
      >
        null
      </div>
      <div
        style={{
          ...position({ x: 1230, y: 545, width: 260, height: 85 }),
          boxSizing: "border-box",
          border: `4px solid ${pink}`,
          borderRadius: 18,
          opacity: frame,
        }}
      />
      <svg width={1920} height={960} style={{ position: "absolute", left: 0, top: 0 }}>
        <title>分からない本の代わりの数</title>
        <HArrow x1={1500} x2={1590} y={588} draw={arrow} color={pink} />
      </svg>
      <div
        style={{
          ...position({ x: 1600, y: 555, width: 220, height: 65 }),
          ...center,
          boxSizing: "border-box",
          border: `4px dashed ${pink}`,
          borderRadius: 18,
          background: "rgba(255,255,255,0.92)",
          color: pink,
          fontFamily: japanese,
          fontSize: 36,
          fontWeight: 700,
          opacity: ghost,
        }}
      >
        100ページ
      </div>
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
