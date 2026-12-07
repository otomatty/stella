// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「図書室には、棚の点検記録があります。」トレーとカード (棚 B2 / 通路 3) が出て、青の付箋 auditRows が貼られる。
// 1 「掲示の係に、この記録の一覧を渡したいと思います。」右に看板「掲示用」と、空のトレーの破線の枠が出る。
// 2 「掲示の係が書き換えても、点検記録は変えたくありません。」左のカードの「通路 3」をピンクの枠で囲む。
// 3 「一覧を返すメソッドは、どう書けばよいでしょうか。」右端にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: トレー [300,560,480,100]、カード [420,470,240,150]、青の付箋 [320,396,280,68]。
// 1: 0 に看板「掲示用」 [1180,330,300,100]、破線のトレー [1100,560,480,100]。
// 2: 1 に「通路 3」の枠 [424,539,232,68]。
// 3: 2 に「?」 [1650,330,240,260]。

import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  AuditCard,
  blue,
  cardLeft,
  clamp,
  easeOut,
  ink,
  japanese,
  leftTray,
  Note,
  PinkFrame,
  pink,
  Stage,
  TrayBack,
  TrayLip,
  position,
  rightTray,
} from "./audit-story-parts";

const center = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

export default function AuditWishStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [1.5, 1.5, 1.5, 1.5]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);

  const tray = easeOut(progress(0, 0, 0.4));
  const card = easeOut(progress(0, 0.3, 0.4));
  const note = easeOut(progress(0, 0.7, 0.4));
  const sign = easeOut(progress(1, 0, 0.4));
  const dashed = easeOut(progress(1, 0.3, 0.4));
  const frameIn = progress(2, 0.3, 0.4);
  const question = easeOut(progress(3, 0, 0.4));

  return (
    <Stage>
      <TrayBack x={leftTray} p={tray} />
      <AuditCard x={cardLeft} p={card} />
      <TrayLip x={leftTray} p={tray} />
      <Note name="auditRows" color={blue} x={320} p={note} width={280} />
      <div
        style={{
          ...position({ x: 1180, y: 330, width: 300, height: 100 }),
          ...center,
          borderRadius: 16,
          background: ink,
          color: "#fff",
          fontFamily: japanese,
          fontSize: 56,
          fontWeight: 700,
          opacity: Math.min(1, sign * 1.5),
          transform: `scale(${0.94 + 0.06 * sign})`,
        }}
      >
        掲示用
      </div>
      <TrayBack x={rightTray} p={dashed} dashed />
      <PinkFrame rect={{ x: 424, y: 539, width: 232, height: 68 }} opacity={frameIn} />
      <div
        style={{
          ...position({ x: 1650, y: 330, width: 240, height: 260 }),
          ...center,
          borderRadius: 40,
          background: "rgba(255,255,255,0.92)",
          color: pink,
          fontFamily: japanese,
          fontSize: 220,
          fontWeight: 700,
          opacity: Math.min(1, question * 1.5),
          transform: `scale(${0.94 + 0.06 * question})`,
        }}
      >
        ?
      </div>
    </Stage>
  );
}
