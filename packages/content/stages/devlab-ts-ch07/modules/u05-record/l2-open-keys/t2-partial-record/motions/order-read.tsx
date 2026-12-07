// 文と動きの対応 (左にコード、右に注文の値の札と、読んだ結果の札)
// 0 「書かない picture を読むと、number か undefined です。」4 行目を明るくし、order.picture に紫の下線。下のパネルの picture の下に紫の札 number | undefined が出る。
// 1 「値が無いときは、右の 0 を使います。」4 行目の ?? 0 にピンクの下線。札の枠がピンクになる。
// 2 「picture は書いていないので、0 冊です。」札が青の 0 冊に替わる。
// 3 「novel は書いてあるので、2 冊です。」5 行目を明るくし、下のパネルの novel の下に青の札 2 冊が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,260,976,290]、1 行 39px)
// 0: 紫の札 number | undefined [1068,552,250,60]。
// 1: 同じ札がピンクの枠。
// 2: 青の札 0 冊 [1068,552,250,60]。
// 3: 青の札 2 冊 [1334,552,250,60]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  bottomY,
  Canvas,
  Panel,
  pink,
  Tag,
  topY,
  useMotionTime,
  violet,
} from "./order-parts";

const lines = [
  'type Genre = "picture" | "novel" | "guide";',
  "type Order = Partial<Record<Genre, number>>;",
  "const order: Order = { novel: 2 };",
  "console.log(order.picture ?? 0); // => 0",
  "console.log(order.novel ?? 0); // => 2",
];

export default function OrderRead({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.4, 1.2, 1.2, 1.2]);
  const typeTag = progress(0, 0.3, 0.8);
  const hot = progress(1, 0.2, 0.5);
  const zero = progress(2, 0.2, 0.7);
  const two = progress(3, 0.3, 0.8);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={260}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3] },
          { at: beats[3].start, lines: [4] },
        ]}
        underlines={[
          {
            line: 3,
            text: "order.picture",
            color: violet,
            from: beats[0].start,
            to: beats[1].start,
          },
          { line: 3, text: "?? 0", color: pink, from: beats[1].start, to: beats[3].start },
        ]}
      />
      <Panel top={topY} title="値 order" color={blue} />
      <Tag genre="picture" top={topY} row={0} text="picture" kind="empty" />
      <Tag genre="novel" top={topY} row={0} text="novel: 2" kind="value" />
      <Tag genre="guide" top={topY} row={0} text="guide" kind="empty" />
      <Panel top={bottomY} title="読んだ値" color={blue} />
      <Tag
        genre="picture"
        top={bottomY}
        row={0}
        text="number | undefined"
        kind="type"
        size={19}
        opacity={typeTag * (1 - zero)}
        hot={hot}
      />
      <Tag genre="picture" top={bottomY} row={0} text="0 冊" kind="value" opacity={zero} />
      <Tag genre="novel" top={bottomY} row={0} text="2 冊" kind="value" opacity={two} />
    </Canvas>
  );
}
