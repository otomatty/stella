// 文と動きの対応 (左にコード、右に型の札と値の札)
// 0 「表示すると、pin のない値が出ます。」9 行目を明るくする。青の値のパネルに札 4 つが出る (型のパネルは最初から出ている)。
// 1 「型の札と値が、4 つずつそろいました。」間にすみれ色の札「4 つと 4 つ」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,230,976,407])
// 0: 型のパネル [1044,200,832,220]、値のパネル [1044,490,832,220]。pin の位置は両方とも空。
// 1: 札「4 つと 4 つ」 [1204,430,512,52]。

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
} from "./omit-parts";

const lines = [
  "type Member = { id: number; fullName: string; pin: string;",
  "  phone: string; joinedOn: string };",
  'function toCard(member: Member): Omit<Member, "pin"> {',
  "  return {",
  "    id: member.id, fullName: member.fullName,",
  "    phone: member.phone, joinedOn: member.joinedOn,",
  "  };",
  "}",
  "console.log(toCard(yamada));",
];
const kept: Key[] = ["id", "fullName", "phone", "joinedOn"];

export default function OmitCheck({ beats }: MotionProps) {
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
        lit={[{ at: beats[0].start, lines: [8] }]}
      />
      <Panel top={topY} title='型 Omit<Member, "pin">' color={violet} />
      {kept.map((name) => (
        <TypeTag key={name} name={name} top={topY} />
      ))}
      <Panel top={bottomY} title="値 toCard(yamada)" color={blue} opacity={values} />
      {kept.map((name) => (
        <ValueTag key={name} name={name} top={bottomY} opacity={values} />
      ))}
      <Banner text="4 つと 4 つ" color={violet} opacity={same} />
    </Canvas>
  );
}
