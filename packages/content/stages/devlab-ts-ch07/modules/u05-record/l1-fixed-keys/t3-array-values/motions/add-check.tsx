// 文と動きの対応 (左にコード、右に図)。add-how の図を引き継ぎ、青の札 plan (y 170) と紫の札 next (y 430) を同じ形で置く。
// 0 「呼び出すと、novel の棚だけが替わった新しい予定が、next に入ります。」9 行目を明るくし、next に紫の下線。next の札をピンクで囲む。
// 1 「元の予定の novel の棚は、雨の本だけのままです。」10 行目を明るくし、plan.novel に青の下線。囲みが plan の novel の棚へ移る。
// 2 「新しい予定の novel の棚には、月の本も入っています。」next.novel に紫の下線。囲みが next の novel の棚へ移る。
// 3 「genre は Genre 型なので、plan の棚は必ず配列です。」7 行目を明るくし、plan[genre] に青の下線。plan の novel の棚をピンクで囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 囲み [1036,422,848,206] (next の札)。
// 1: 囲み [1331,225,258,120] (plan の novel の棚)。
// 2: 囲み [1331,485,258,120] (next の novel の棚)。
// 3: 囲み [1331,225,258,120] (plan の novel の棚)。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  CardFrame,
  Shelf,
  ShelfCanvas,
  PlanCode,
  baseChips,
  blue,
  genres,
  useMotionTime,
  violet,
} from "./shelf-parts";

export default function AddCheck({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1, 0.9, 0.9, 1]);
  const whole = progress(0) * (1 - progress(1));
  const original = progress(1) * (1 - progress(2)) + progress(3);
  const renewed = progress(2) * (1 - progress(3));
  return (
    <ShelfCanvas>
      <PlanCode
        time={time}
        lit={[
          { at: beats[0].start, lines: [8] },
          { at: beats[1].start, lines: [9] },
          { at: beats[3].start, lines: [6] },
        ]}
        underlines={[
          { line: 8, text: "next", color: violet, from: beats[0].start, to: beats[1].start },
          { line: 9, text: "plan.novel", color: blue, from: beats[1].start, to: beats[2].start },
          { line: 9, text: "next.novel", color: violet, from: beats[2].start, to: beats[3].start },
          { line: 6, text: "plan[genre]", color: blue, from: beats[3].start },
        ]}
      />
      <CardFrame y={170} color={blue} name="plan" tail=": Plan" />
      {genres.map((genre, index) => (
        <Shelf
          key={genre}
          index={index}
          y={170}
          name={genre}
          chips={baseChips[genre].map((text) => ({ text, color: blue }))}
          glow={genre === "novel" ? original : 0}
        />
      ))}
      <CardFrame y={430} color={violet} name="next" glow={whole} />
      {genres.map((genre, index) => {
        const chips = baseChips[genre].map((text) => ({ text, color: blue }));
        if (genre === "novel") chips.push({ text: "月の本", color: violet });
        return (
          <Shelf
            key={genre}
            index={index}
            y={430}
            name={genre}
            chips={chips}
            glow={genre === "novel" ? renewed : 0}
          />
        );
      })}
    </ShelfCanvas>
  );
}
