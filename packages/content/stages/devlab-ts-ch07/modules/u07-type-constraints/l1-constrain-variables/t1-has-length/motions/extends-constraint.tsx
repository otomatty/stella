// 文と動きの対応 (左にコード、右に型変数 T の箱と値の札。前の場面の終わりの絵から続ける)
// 0 「そこで、T の後ろに extends を書いて、型を限ります。」1 行目を、T に extends { length: number } を足した行へ書き換える。
//   2 行目の赤い ✕ が消える。
// 1 「length を持つ型だけに限る、という約束です。」extends { length: number } に紫の下線。箱の説明が「length を持つものだけ」に替わる。
// 2 「これで、T の値は、必ず length を持ちます。」「7」の札が薄くなり、ピンクの札が「渡せない」に替わる。
// 3 「a の length を、読めるようになりました。」2 行目を明るくし、右端に緑の ○。
// (用語「型引数の制約」の文) 暗い間に、箱をピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,330,1000,~170]、1 行 36px)
// 0: 1 行目 [24,358,1000,36]。
// 2: 札 [1056,420,240,96]・[1336,420,240,96]・[1616,420,240,96] ( 「7」だけ薄い)、ピンクの札 [1626,550,220,52]。
// 3: ○ [968,395,36,36]。
// 用語の文のあと: 箱の枠 [1046,190,840,140]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { blue, Canvas, PinkTag, TBox, ValueCard, useMotionTime, violet } from "./length-parts";

const lines = [
  "function pickLonger<T>(a: T, b: T): T {",
  "  return a.length >= b.length ? a : b;",
  "}",
];
const constrained = "function pickLonger<T extends { length: number }>(a: T, b: T): T {";

export default function ExtendsConstraint({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [2.6, 2.4, 2.6, 2.4]);
  // 用語の文は beats に入らないので、前の文の終わりから数える。
  const termFrame = Math.min(1, Math.max(0, (time - (beats[3].end + 0.3)) / 0.3));
  const swapped = progress(0, 0.3, 0.9);
  const crossOut = 1 - swapped;
  const newCaption = progress(1, 0.2, 0.7);
  const dim = progress(2, 0.2, 0.8);
  const ok = progress(3, 0.5, 0.9);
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
          { at: beats[3].start, lines: [1] },
        ]}
        underlines={[
          {
            line: 0,
            text: "extends { length: number }",
            color: violet,
            from: beats[1].start + 0.3,
          },
          { line: 1, text: "a.length", color: blue, from: beats[3].start + 0.3 },
        ]}
        swaps={[{ line: 0, to: constrained, at: beats[0].start + 0.3 }]}
      />
      <text
        x={968}
        y={413}
        fontSize={40}
        fontWeight={700}
        fill="#D92D20"
        dominantBaseline="central"
        opacity={crossOut}
      >
        ✕
      </text>
      <circle cx={986} cy={413} r={16} fill="none" stroke="#16A34A" strokeWidth={6} opacity={ok} />
      <TBox
        x={1056}
        y={200}
        width={820}
        height={120}
        caption="どんな型でも入る"
        captionOpacity={1 - newCaption}
        frame={termFrame}
      />
      <text
        x={1180}
        y={260}
        dominantBaseline="central"
        fontSize={38}
        fontWeight={700}
        opacity={newCaption}
      >
        length を持つものだけ
      </text>
      <ValueCard x={1056} y={420} width={240} label="月の本" family="Noto Sans JP" />
      <ValueCard x={1336} y={420} width={240} label="[1, 2]" />
      <ValueCard x={1616} y={420} width={240} label="7" opacity={1 - 0.75 * dim} frame={1 - dim} />
      <PinkTag x={1626} y={550} width={220} label={dim > 0.5 ? "渡せない" : "length がない"} />
    </Canvas>
  );
}
