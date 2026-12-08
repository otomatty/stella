// 文と動きの対応 (左にコード、右に図)。
// 0 「コードでは、返却された本の一覧は returned です。」1・2 行目を明るくし、returned に紫の下線。
//   returned の札 (novel・novel・guide の三つの枠、紫の値) が出る。
// 1 「数の記録は counts で、全ジャンルを 0 で用意します。」3〜5 行目を明るくし、counts に青の下線。
//   青の札 counts (picture・novel・guide が 0・0・0) が出る。
// 2 「返却された本を、一冊ずつ genre に取り出します。」6 行目を明るくし、genre に紫の下線。
//   returned の 1 つ目の枠に紫の枠が付き、紫の札 genre (novel) が出る。
// 3 「二つのプラスで、genre の札の数を 1 増やします。」7 行目を明るくし、counts に青・genre に紫・++ にピンクの下線。
//   genre から counts の novel へ紫の矢印が伸び、novel が 0 から 1 に替わってピンクの枠が付く。
// 4 「二冊目も小説なので、小説の札は 2 になります。」6・7 行目を明るくする。returned の 2 つ目の枠に紫の枠が移り、
//   counts の novel が 1 から 2 に替わる。
// 5 「三冊目は guide なので、guide の札が 1 になります。」returned の 3 つ目の枠に紫の枠が移り、
//   genre の枠と矢印が guide の上へ動き、counts の guide が 0 から 1 に替わる。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,180,976,446])
// 0: returned の札 [1044,170,832,190]。
// 1: 0 に counts の札 [1044,630,832,190] (0・0・0)。
// 2: 1 に genre の札 [1044,400,832,190] (novel の枠 [1336,460,248,110])、returned の枠 [1064,226,256,118] に紫の枠。
// 3: 矢印 [1448,576,24,100]、counts の novel の枠 [1336,690,248,110] が 1。
// 4: returned の枠 [1332,226,256,118] に紫の枠、counts の novel が 2。
// 5: returned の枠 [1600,226,256,118] に紫の枠、genre と矢印が右へ動く、counts の guide [1604,690,248,110] が 1。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  CardFrame,
  CountCanvas,
  CountCode,
  Slot,
  Values,
  blue,
  ink,
  pink,
  slotX,
  useMotionTime,
  violet,
} from "./count-parts";

const returnedValues = ["novel", "novel", "guide"] as const;

export default function CountHow({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.6, 0.6, 0.6, 1.2, 1.0, 1.2]);
  const returned = progress(0);
  const counts = progress(1);
  const genre = progress(2);
  const arrow = progress(3, 0, 0.4);
  const one = progress(3, 0.4, 0.8);
  const second = progress(4, 0, 0.3);
  const two = progress(4, 0.3, 0.7);
  const third = progress(5, 0, 0.5);
  const guide = progress(5, 0.4, 0.8);
  const hot = (index: number) => {
    if (index === 0) return genre * (1 - second);
    if (index === 1) return second * (1 - third);
    return third;
  };
  const genreX = slotX(1) + 268 * third;
  const arrowX = genreX + 124;
  const novelValues = [
    { text: "0", color: blue, opacity: 1 - one },
    { text: "1", color: blue, opacity: one * (1 - two) },
    { text: "2", color: blue, opacity: two },
  ];
  const guideValues = [
    { text: "0", color: blue, opacity: 1 - guide },
    { text: "1", color: blue, opacity: guide },
  ];
  return (
    <CountCanvas>
      <CountCode
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1] },
          { at: beats[1].start, lines: [2, 3, 4] },
          { at: beats[2].start, lines: [5] },
          { at: beats[3].start, lines: [6] },
          { at: beats[4].start, lines: [5, 6] },
        ]}
        underlines={[
          { line: 1, text: "returned", color: violet, from: beats[0].start, to: beats[1].start },
          { line: 2, text: "counts", color: blue, from: beats[1].start, to: beats[2].start },
          { line: 5, text: "genre", color: violet, from: beats[2].start, to: beats[3].start },
          { line: 6, text: "counts", color: blue, from: beats[3].start },
          { line: 6, text: "genre", color: violet, from: beats[3].start },
          { line: 6, text: "++", color: pink, from: beats[3].start },
        ]}
      />
      <CardFrame y={170} color={ink} name="returned" opacity={returned} />
      {returnedValues.map((value, index) => (
        <Slot
          // biome-ignore lint/suspicious/noArrayIndexKey: 並びが固定の図
          key={index}
          index={index}
          y={170}
          name={String(index)}
          value={value}
          valueColor={violet}
          opacity={returned}
          hot={hot(index)}
        />
      ))}
      <CardFrame y={400} color={violet} name="genre" opacity={genre} />
      <Slot index={1} x={genreX} y={400} opacity={genre} />
      <Values
        x={genreX}
        y={400}
        items={[
          { text: "novel", color: violet, opacity: genre * (1 - third) },
          { text: "guide", color: violet, opacity: genre * third },
        ]}
      />
      <CardFrame y={630} color={blue} name="counts" opacity={counts} />
      <Slot index={0} y={630} name="picture" value="0" valueColor={blue} opacity={counts} />
      <Slot index={1} y={630} name="novel" opacity={counts} ring={one * (1 - third)} />
      <Values
        x={slotX(1)}
        y={630}
        items={novelValues.map((v) => ({ ...v, opacity: v.opacity * counts }))}
      />
      <Slot index={2} y={630} name="guide" opacity={counts} ring={guide} />
      <Values
        x={slotX(2)}
        y={630}
        items={guideValues.map((v) => ({ ...v, opacity: v.opacity * counts }))}
      />
      <g opacity={arrow} fill="none" stroke={violet} strokeWidth={6} strokeLinecap="round">
        <path d={`M${arrowX} 590 V ${590 + 86 * arrow}`} />
        <path
          d={`M${arrowX - 12} 664 L${arrowX} 678 L${arrowX + 12} 664`}
          opacity={arrow > 0.9 ? 1 : 0}
        />
      </g>
    </CountCanvas>
  );
}
