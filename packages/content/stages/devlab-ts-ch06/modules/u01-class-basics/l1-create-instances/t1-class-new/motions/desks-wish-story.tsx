// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「図書室に、本を返す返却窓口を作ります。」天板の上に、札「返却窓口」が 1 枚、灰の破線の枠 (これから作る物) で出る。
// 1 「窓口は、一つ目と二つ目を別々に用意したいと思います。」中央の破線の札が消え、左に青の破線の札、右に紫の破線の札が出る。
// 2 「別々の窓口は、どう作ればよいでしょうか。」右端にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 札 (中央) [780,535,360,110]。
// 1: 札 (左・青) [420,535,360,110]、札 (右・紫) [1140,535,360,110]。
// 2: 1 に「?」 [1700,330,200,260]。

import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  DeskTag,
  Stage,
  blue,
  center,
  clamp,
  easeOut,
  japanese,
  pink,
  position,
  violet,
} from "./desks-story-parts";

export default function DesksWishStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [0.8, 1.0, 0.8]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);

  const first = easeOut(progress(0, 0.2, 0.5));
  const centerOut = progress(1, 0, 0.4);
  const left = easeOut(progress(1, 0.2, 0.5));
  const right = easeOut(progress(1, 0.4, 0.5));
  const question = easeOut(progress(2, 0.1, 0.5));

  return (
    <Stage>
      <DeskTag cx={960} show={first} color="#9A9AA4" dashed fade={1 - centerOut} />
      <DeskTag cx={600} show={left} color={blue} dashed />
      <DeskTag cx={1320} show={right} color={violet} dashed />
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
