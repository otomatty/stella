// 文と動きの対応 (左にコード、右に型変数 T の箱と値の札)
// 0 「型変数 T のまま、長い方を返す関数を書きます。」1 行目を明るくし、最初の T に紫の下線。紫の箱 (T だけ) が出る。
// 1 「二つの値の length を比べて、長い方を返します。」2 行目を明るくし、a.length と b.length に青の下線。
// 2 「ところが、a の length を読むと、コンパイルエラーになります。」2 行目に赤い ✕。a.length の下線がピンクになる。
// 3 「T には、どんな型の値でも渡せるからです。」箱に「どんな型でも入る」が出て、青い札「月の本」「[1, 2]」「7」が並ぶ。
// 4 「コンパイラは、length が無い値の可能性を見つけて止めます。」「7」の札にピンクの枠と、ピンクの札「length がない」が付く。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,330,1000,~170]、1 行 36px)
// 0: 箱 [1056,200,820,120]、T [1080,224,72,72]。
// 3: 札 [1056,420,240,96]・[1336,420,240,96]・[1616,420,240,96]。
// 4: 「7」の枠 [1606,410,260,116]、ピンクの札 [1626,550,220,52]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  Canvas,
  PinkTag,
  pink,
  TBox,
  ValueCard,
  useMotionTime,
  violet,
} from "./length-parts";

const lines = [
  "function pickLonger<T>(a: T, b: T): T {",
  "  return a.length >= b.length ? a : b;",
  "}",
];

export default function WrongLength({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [2.4, 2.6, 3.0, 2.2, 2.8]);
  const box = progress(0, 0.5, 1.0);
  const cross = progress(2, 0.6, 1.0);
  const caption = progress(3, 0.1, 0.6);
  const cards = progress(3, 0.6, 1.2);
  const hot = progress(4, 0.2, 0.7);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={330}
        width={1000}
        fontSize={24}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
        ]}
        underlines={[
          { line: 0, text: "T", nth: 1, color: violet, from: beats[0].start + 0.5 },
          {
            line: 1,
            text: "a.length",
            color: blue,
            from: beats[1].start + 0.4,
            to: beats[2].start + 0.2,
          },
          { line: 1, text: "b.length", color: blue, from: beats[1].start + 0.9 },
          { line: 1, text: "a.length", color: pink, from: beats[2].start + 0.2 },
        ]}
      />
      <text
        x={968}
        y={413}
        fontSize={40}
        fontWeight={700}
        fill="#D92D20"
        dominantBaseline="central"
        opacity={cross}
      >
        ✕
      </text>
      <TBox
        x={1056}
        y={200}
        width={820}
        height={120}
        caption="どんな型でも入る"
        opacity={box}
        captionOpacity={caption}
      />
      <ValueCard
        x={1056}
        y={420}
        width={240}
        label="月の本"
        family="Noto Sans JP"
        opacity={cards}
      />
      <ValueCard x={1336} y={420} width={240} label="[1, 2]" opacity={cards} />
      <ValueCard x={1616} y={420} width={240} label="7" opacity={cards} frame={hot} />
      <PinkTag x={1626} y={550} width={220} label="length がない" opacity={hot} />
    </Canvas>
  );
}
