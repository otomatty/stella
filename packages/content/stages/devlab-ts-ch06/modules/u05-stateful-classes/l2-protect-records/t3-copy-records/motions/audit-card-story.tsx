// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 場面の最初から、左のトレーにカード (棚 B2 / 通路 3) が載り、青の付箋 auditRows が貼られている。
// 0 「新しいトレーに、点検のカードを載せて渡したとします。」右に紫の付箋 noticeRows の新しいトレーが出て、
//   カードが右のトレーへ移る (左の元の位置には薄い跡だけ残る)。
// 1 「トレーは新しくても、カードは元の一枚です。」右のカードをピンクの枠で囲む。
// 2 「掲示の係が書き換えると、元の記録が変わります。」カードの「通路 3」が「通路 9」に替わる。
// 3 「そこで、カードの写しを取って、写しをトレーに載せます。」巻き戻す。カード (通路 3) が左のトレーに戻り、
//   そこから紫の点線の枠の写し (通路 3) が分かれて右のトレーへ入る。
// 4 「写しを書き換えても、元のカードは変わりません。」右の写しが「通路 9」に替わる。左のカードをピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 開始時: 左のトレー [300,560,480,100]、カード [420,470,240,150]、青の付箋 [320,396,280,68]。
// 0: 右のトレー [1100,560,480,100]、紫の付箋 [1130,396,300,68]、カード [1220,470,240,150]、左に薄い跡 [420,470,240,150]。
// 1: 0 にカードの枠 [1210,460,260,170]。
// 2: 1 のカードが「通路 9」。
// 3: カードは左 [420,470,240,150] に戻り、写し [1220,470,240,150] が右のトレーに入る。
// 4: 3 に、写しが「通路 9」、左のカードの枠 [410,460,260,170]。

import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  AuditCard,
  blue,
  CardFrame,
  cardLeft,
  cardRight,
  cardSize,
  cardY,
  clamp,
  easeInOut,
  easeOut,
  leftTray,
  Note,
  rightTray,
  Stage,
  TrayBack,
  TrayLip,
  position,
  violet,
} from "./audit-story-parts";

export default function AuditCardStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [2.2, 1.2, 1.5, 2.6, 1.8]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);

  const tray = easeOut(progress(0, 0, 0.4));
  const note = easeOut(progress(0, 0.2, 0.4));
  const move = easeInOut(progress(0, 0.7, 0.9));
  const back = easeInOut(progress(3, 0, 0.6));
  const cardX = cardLeft + (cardRight - cardLeft) * (move - back);
  const trace = 0.3 * move * (1 - back);
  const frameOne = progress(1, 0.3, 0.3) * (1 - progress(3, 0, 0.2));
  const aisleNine = Math.max(0, progress(2, 0.6, 0.3) - progress(3, 0, 0.3));
  const copyIn = progress(3, 0.6, 0.2);
  const copyX = cardLeft + (cardRight - cardLeft) * easeInOut(progress(3, 0.7, 0.9));
  const copyNine = progress(4, 0.4, 0.3);
  const leftFrame = progress(4, 0.2, 0.3);

  return (
    <Stage>
      <TrayBack x={leftTray} p={1} />
      <TrayBack x={rightTray} p={tray} />
      <div
        style={{
          ...position({ x: cardLeft, y: cardY, ...cardSize }),
          boxSizing: "border-box",
          borderRadius: 12,
          border: "2px dashed #9A9AA4",
          opacity: trace,
        }}
      />
      <AuditCard x={cardX} aisle={aisleNine} />
      <AuditCard x={copyX} aisle={copyNine} p={copyIn} copy />
      <TrayLip x={leftTray} p={1} />
      <TrayLip x={rightTray} p={tray} />
      <Note name="auditRows" color={blue} x={320} p={1} width={280} />
      <Note name="noticeRows" color={violet} x={1130} p={note} width={300} />
      <CardFrame x={cardX} opacity={frameOne} />
      <CardFrame x={cardLeft} opacity={leftFrame} />
    </Stage>
  );
}
