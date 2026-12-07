// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 場面の最初から、板「下書き」に札「月」が掛かり、青の付箋 weekdays が貼られている (場面 1 と同じ位置)。
// 0 「下書きの板をそのまま掲示すると、足した札も掲示に出ます。」紫の付箋 closedWeekdays が同じ板の右上に貼られ、
//   札「水」が 2 つ目のフックに掛かる。2 枚の札をピンクの枠で囲む。
// 1 「そこで、確定するときに板の写しを作ります。」札「水」と紫の付箋が消える。元の板が左に寄り、
//   右に少し小さい板「確定」が分かれて出る。写しにも札「月」。紫の付箋は写しに貼る。
// 2 「下書きに札を足しても、写しは月曜日だけです。」元の板の 2 つ目のフックに札「水」。写しの札「月」をピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (付箋は回転前)
// 開始時: 板 [380,210,600,430]、札「月」 [442,357,110,170]、青の付箋 [334,168,260,68]。
// 0: 紫の付箋 [634,168,380,68]、札「水」 [564,357,110,170]、2 枚の札の枠 [434,349,248,186]。
// 1: 元の板 [280,210,600,430]、札「月」 [342,357,110,170]、青の付箋 [234,168,260,68]、
//    写しの板 [1100,296,480,344]、札「月」 [1138,433,88,136]、紫の付箋 [1200,254,380,68]。
// 2: 1 に元の板の札「水」 [464,357,110,170]、写しの札「月」の枠 [1130,425,104,152]。

import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock, beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Board,
  clamp,
  easeInOut,
  easeOut,
  lerp,
  Note,
  noteRect,
  original,
  PinkFrame,
  Stage,
  Tag,
  tagRect,
} from "./weekdays-story-parts";

const copyAt = { x: 1100, y: 296, scale: 0.8 };

export default function WeekdaysBoardCopyStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elapsed = beatElapsed(beats, frame, fps);
  const time = beatClock(beats, [1.8, 2.0, 2.1]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);
  const nearEnd = (beat: number) => {
    const { start, end } = beats[beat];
    const length = end - start;
    return interpolate(elapsed(beat), [length * 0.84, length * 0.94], [0, 1], clamp);
  };

  const split = easeInOut(progress(1, 0.3, 0.5));
  const board = { ...original, x: original.x - 100 * split };
  const out = easeInOut(progress(1, 0.6, 0.8));
  const copy = {
    x: lerp(board.x + 60, copyAt.x, out),
    y: lerp(210 + 40, copyAt.y, out),
    scale: lerp(0.7, copyAt.scale, out),
  };
  const copyOpacity = progress(1, 0.6, 0.3);
  const leave = 1 - progress(1, 0, 0.3);
  const violetIn = easeOut(progress(0, 0, 0.5));
  const violetOnCopy = easeOut(progress(1, 1.4, 0.5));
  const first = tagRect(board, 0);
  const second = tagRect(board, 1);
  const bothFrame = nearEnd(0) * (1 - progress(1, 0, 0.15));
  const copyFrame = nearEnd(2);
  const copyTag = tagRect(copy, 0);
  const closedNote = noteRect(board, "closedWeekdays", 300);
  const copyNote = noteRect({ ...copyAt, x: copy.x, y: copy.y }, "closedWeekdays", 146);

  return (
    <Stage>
      <Board board={copy} title="確定" opacity={copyOpacity} />
      <Board board={board} title="下書き" />
      <Tag rect={first} label="月" drop={1} distance={78} />
      <Tag
        rect={second}
        label="水"
        drop={Math.max(progress(0, 0.5, 0.4) * leave, progress(2, 0.3, 0.4))}
        distance={54}
      />
      <Tag
        rect={copyTag}
        label="月"
        drop={progress(1, 1.3, 0.4)}
        distance={38}
        opacity={copyOpacity}
      />
      <PinkFrame
        rect={{ ...first, width: second.x + second.width - first.x }}
        padding={8}
        opacity={bothFrame}
      />
      <PinkFrame rect={copyTag} padding={8} opacity={copyFrame} />
      <Note name="weekdays" rect={noteRect(board, "weekdays")} rotation={-3} opacity={1} />
      <Note
        name="closedWeekdays"
        rect={{ ...closedNote, x: closedNote.x + 340 * (1 - violetIn) }}
        rotation={3}
        opacity={Math.min(1, violetIn * 4) * leave}
      />
      <Note
        name="closedWeekdays"
        rect={{ ...copyNote, x: copyNote.x + 300 * (1 - violetOnCopy) }}
        rotation={3}
        opacity={Math.min(1, violetOnCopy * 4)}
      />
    </Stage>
  );
}
