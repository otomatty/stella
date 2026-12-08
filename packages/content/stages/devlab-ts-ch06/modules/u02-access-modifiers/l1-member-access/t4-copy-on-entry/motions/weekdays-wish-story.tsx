// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「休室曜日の下書きに、月曜日の札が掛かっています。」板「下書き」と札「月」が出て、青の付箋 weekdays が貼られる。
// 1 「この下書きを渡して、休室曜日を確定したいと思います。」右に看板「確定」と、板の形の破線の枠が出る。
// 2 「あとで下書きに水曜日を足しても、確定は変えたくありません。」左の板の 2 つ目のフックに札「水」が薄く出て、
//   右の破線の枠をピンクにする。
// 3 「コンストラクタは、どう書けばよいでしょうか。」右端にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (付箋は回転前)
// 0: 板 [380,210,600,430]、札「月」 [442,357,110,170]、青の付箋 [334,168,260,68]。
// 1: 0 に看板「確定」 [1170,105,300,100]、破線の枠 [1020,210,600,430]。
// 2: 1 に札「水」 (不透明度 0.35) [564,357,110,170]、破線の枠がピンク。
// 3: 2 に「?」 [1700,320,200,260]。

import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Board,
  center,
  clamp,
  easeOut,
  ink,
  japanese,
  Note,
  noteRect,
  original,
  PinkFrame,
  pink,
  pop,
  position,
  Stage,
  Tag,
  tagRect,
} from "./weekdays-story-parts";

export default function WeekdaysWishStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [1.5, 1.5, 2.1, 1.5]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);

  const noteDrop = easeOut(progress(0, 0.8, 0.4));
  const sign = easeOut(progress(1, 0, 0.4));
  const dashed = easeOut(progress(1, 0.3, 0.4));
  const toPink = progress(2, 0, 0.4);
  const ghost = progress(2, 0.4, 0.4);
  const question = easeOut(progress(3, 0, 0.4));
  const note = noteRect(original, "weekdays");

  return (
    <Stage>
      <Board board={original} title="下書き" />
      <Tag rect={tagRect(original, 0)} label="月" drop={progress(0, 0, 0.4)} distance={78} />
      <Tag rect={tagRect(original, 1)} label="水" drop={ghost} distance={54} opacity={0.35} />
      <Note
        name="weekdays"
        rect={{ ...note, y: note.y - 102 * (1 - noteDrop) }}
        rotation={-3}
        opacity={Math.min(1, noteDrop * 4)}
      />
      <div
        style={{
          ...position({ x: 1170, y: 105, width: 300, height: 100 }),
          ...center,
          ...pop(sign),
          borderRadius: 16,
          background: ink,
          color: "#fff",
          fontFamily: japanese,
          fontSize: 56,
          fontWeight: 700,
        }}
      >
        確定
      </div>
      <div style={{ opacity: dashed * (1 - toPink) }}>
        <GreyDashed />
      </div>
      <PinkFrame
        rect={{ x: 1020, y: 210, width: 600, height: 430 }}
        padding={0}
        opacity={dashed * toPink}
        dashed
      />
      <div
        style={{
          ...position({ x: 1700, y: 320, width: 200, height: 260 }),
          ...center,
          ...pop(question),
          color: pink,
          fontFamily: japanese,
          fontSize: 220,
          fontWeight: 700,
        }}
      >
        ?
      </div>
    </Stage>
  );
}

function GreyDashed() {
  return (
    <div
      style={{
        ...position({ x: 1020, y: 210, width: 600, height: 430 }),
        border: "4px dashed #9A9AA4",
        borderRadius: 14,
        boxSizing: "border-box",
      }}
    />
  );
}
