// 文と動きの対応 (左にコード、右に型の札と値の札)
// 0 「表示すると、番号と氏名だけの値が出ます。」7 行目を明るくする。青の値のパネルに札 2 つが出る (型のパネルは最初から出ている)。
// 1 「型の札と値が、二つずつそろいました。」間にすみれ色の札「2 つと 2 つ」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,230,976,273])
// 0: 型のパネル [1044,200,832,220]、値のパネル [1044,490,832,220]。
// 1: 札「2 つと 2 つ」 [1204,430,512,52]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Banner,
  blue,
  bottomY,
  Canvas,
  type Key,
  Panel,
  TypeTag,
  topY,
  useMotionTime,
  ValueTag,
  violet,
} from "./pick-parts";

const lines = [
  "type Member = { id: number; fullName: string; pin: string;",
  "  phone: string; joinedOn: string };",
  'type LoanCard = Pick<Member, "id" | "fullName">;',
  "function toLoanCard(member: Member): LoanCard {",
  "  return { id: member.id, fullName: member.fullName };",
  "}",
  "console.log(toLoanCard(yamada));",
];
const picked: Key[] = ["id", "fullName"];

export default function PickCheck({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.2, 1.0]);
  const values = progress(0, 0.3, 0.8);
  const same = progress(1, 0.1, 0.5);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={230}
        width={976}
        fontSize={26}
        time={time}
        lit={[{ at: beats[0].start, lines: [6] }]}
      />
      <Panel top={topY} title="型 LoanCard" color={violet} />
      {picked.map((name) => (
        <TypeTag key={name} name={name} top={topY} />
      ))}
      <Panel top={bottomY} title="値 toLoanCard(yamada)" color={blue} opacity={values} />
      {picked.map((name) => (
        <ValueTag key={name} name={name} top={bottomY} opacity={values} />
      ))}
      <Banner text="2 つと 2 つ" color={violet} opacity={same} />
    </Canvas>
  );
}
