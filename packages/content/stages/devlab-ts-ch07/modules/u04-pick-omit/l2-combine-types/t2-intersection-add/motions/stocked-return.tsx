// 文と動きの対応 (左にコード、右に型の札と値の札)
// 0 「戻り値の型は、Stocked です。」4 行目を明るくし、Stocked に紫の下線。紫の型のパネルに title と copies の札が出る。
// 1 「書名と所蔵数を、両方書いて返します。」5 行目を明るくする。青の値のパネルに札 2 つが出る。
// 2 「表示すると、書名と所蔵数の値が出ます。」7・8 行目を明るくする。値の札の枠が太くなる。
// 3 「型の札と値が、二つずつそろいました。」間にすみれ色の札「2 つと 2 つ」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,260,976,~320]、1 行 39px)
// 0: 型のパネル [1044,200,832,140]、札 [1068,266]・[1264,266]。
// 1: 値のパネル [1044,440,832,140]、札 [1068,506]・[1264,506]。
// 3: 札 [1204,366,512,52]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Banner,
  blue,
  Canvas,
  Panel,
  pink,
  TypeTag,
  useMotionTime,
  ValueTag,
  violet,
} from "./stock-parts";

const lines = [
  "type Book = { id: number; title: string;",
  "  author: string; pages: number };",
  'type Stocked = Pick<Book, "title"> & { copies: number };',
  "function stockOf(): Stocked {",
  '  return { title: "月の本", copies: 3 };',
  "}",
  "console.log(stockOf());",
  '// => { title: "月の本", copies: 3 }',
];
const typeY = 200;
const valueY = 440;

export default function StockedReturn({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.4, 1.8, 1.8, 1.4]);
  const types = progress(0, 0.3, 0.8);
  const values = progress(1, 0.3, 0.8);
  const same = progress(3, 0.1, 0.5);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={230}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3] },
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [6, 7] },
        ]}
        underlines={[
          { line: 3, text: "Stocked", color: violet, from: beats[0].start, to: beats[1].start },
        ]}
      />
      <Panel x={1044} y={typeY} width={832} title="型 Stocked" color={violet} opacity={types} />
      <TypeTag name="title" x={1068} y={typeY + 66} opacity={types} />
      <TypeTag name="copies" x={1264} y={typeY + 66} color={pink} opacity={types} />
      <Panel x={1044} y={valueY} width={832} title="値 stockOf()" color={blue} opacity={values} />
      <ValueTag name="title" x={1068} y={valueY + 66} opacity={values} />
      <ValueTag name="copies" x={1264} y={valueY + 66} opacity={values} />
      <Banner text="2 つと 2 つ" color={violet} opacity={same} y={366} />
    </Canvas>
  );
}
