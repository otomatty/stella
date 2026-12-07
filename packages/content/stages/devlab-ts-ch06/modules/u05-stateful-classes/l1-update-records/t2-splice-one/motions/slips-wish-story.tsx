// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「トレーには R4、R2、R7 の順で控えが入っています。」トレーと控え 3 枚が出て、青の付箋 slipCodes が貼られる。
// 1 「二番目の R2 を、取りに来た人に渡したいと思います。」「R2」をピンクの枠で囲み、右に破線の枠 (渡す先) と薄い「R2」が出る。
// 2 「トレーには、残りの二枚をそのまま残します。」「R4」「R7」をそれぞれ青の破線の枠で囲む。
// 3 「どう書けばよいでしょうか。」右端にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: トレー [300,560,480,100]、控え「R4」[330,470,120,150]・「R2」[480,470,120,150]・「R7」[630,470,120,150]、青の付箋 [320,384,280,68]。
// 1: 0 に ピンクの枠 [470,460,140,150]、破線のトレー [1100,560,480,100]、薄い「R2」[1280,470,120,150] (不透明度 0.3)。
// 2: 1 に 青の破線の枠 [320,460,140,150]・[620,460,140,150]。
// 3: 2 に「?」[1700,330,200,260] (白い地なし)。

import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  center,
  clamp,
  dishX,
  easeOut,
  Frame,
  japanese,
  Note,
  pink,
  Slip,
  slipXs,
  Stage,
  TrayBack,
  TrayLip,
  trayX,
  position,
} from "./slips-parts";

export default function SlipsWishStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [1.5, 1.5, 1.5, 1.5]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);

  const tray = easeOut(progress(0, 0, 0.4));
  const slips = easeOut(progress(0, 0.3, 0.4));
  const note = easeOut(progress(0, 0.7, 0.4));
  const pinkFrame = progress(1, 0, 0.4);
  const dish = easeOut(progress(1, 0.2, 0.4));
  const ghost = easeOut(progress(1, 0.5, 0.4));
  const keep = progress(2, 0.2, 0.4);
  const question = easeOut(progress(3, 0, 0.4));

  return (
    <Stage>
      <TrayBack x={trayX} p={tray} />
      <Slip x={slipXs[0]} label="R4" p={slips} />
      <Slip x={slipXs[1]} label="R2" p={slips} />
      <Slip x={slipXs[2]} label="R7" p={slips} />
      <TrayLip x={trayX} p={tray} />
      <Note name="slipCodes" color={blue} x={320} p={note} width={280} />
      <Frame rect={{ x: 470, y: 460, width: 140, height: 150 }} opacity={pinkFrame} />
      <TrayBack x={dishX} p={dish} dashed />
      <div style={{ opacity: 0.3 * Math.min(1, ghost * 1.5) }}>
        <Slip x={1280} label="R2" />
      </div>
      <Frame
        rect={{ x: 320, y: 460, width: 140, height: 150 }}
        opacity={keep}
        color={blue}
        dashed
      />
      <Frame
        rect={{ x: 620, y: 460, width: 140, height: 150 }}
        opacity={keep}
        color={blue}
        dashed
      />
      <div
        style={{
          ...position({ x: 1700, y: 330, width: 200, height: 260 }),
          ...center,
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
