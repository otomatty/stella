// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「図書室の閲覧席は 2 席です。」天板の上に席の札「北」「南」(席の名前だけ) が出る。
// 1 「北の席の期限は 30 分、南の席の期限は 45 分です。」札に「期限 30 分」「期限 45 分」が入る。
// 2 「今は、開室から 30 分です。」右上に時計の札「いま 30 分」が出る。
// 3 「期限が来た席を空けて、次の人を受け付けたいと思います。」北の札をピンクの枠で囲んで薄くし、南の右に破線の枠 (次の人の席) が出る。
// 4 「どう書けばよいでしょうか。」右端にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 札「北」[330,495,360,150]、「南」[730,495,360,150]。
// 1: 0 に 札の下段「期限 30 分」「期限 45 分」。
// 2: 1 に 時計の札 [1330,400,300,80]。
// 3: 2 に ピンクの枠 [320,485,380,170] (北を薄くする)、破線の枠 [1130,495,360,150]。
// 4: 3 に「?」[1700,330,200,260] (白い地なし)。

import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  center,
  ClockCard,
  clamp,
  EmptySeat,
  easeOut,
  Frame,
  japanese,
  pink,
  position,
  SeatCard,
  Stage,
} from "./passes-parts";

export default function PassesWishStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [1.5, 1.5, 1.5, 1.5, 1.5]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);

  const seats = easeOut(progress(0, 0, 0.4));
  const deadlines = easeOut(progress(1, 0, 0.4));
  const clock = easeOut(progress(2, 0, 0.4));
  const pinkFrame = progress(3, 0, 0.4);
  const fade = progress(3, 0.2, 0.4);
  const next = easeOut(progress(3, 0.5, 0.4));
  const question = easeOut(progress(4, 0, 0.4));

  return (
    <Stage>
      <SeatCard
        x={330}
        name="北"
        deadline="期限 30 分"
        p={seats}
        deadlineP={deadlines}
        fade={fade}
      />
      <SeatCard x={730} name="南" deadline="期限 45 分" p={seats} deadlineP={deadlines} />
      <ClockCard x={1330} y={400} p={clock} />
      <Frame rect={{ x: 320, y: 485, width: 380, height: 170 }} opacity={pinkFrame} />
      <EmptySeat x={1130} p={next} />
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
