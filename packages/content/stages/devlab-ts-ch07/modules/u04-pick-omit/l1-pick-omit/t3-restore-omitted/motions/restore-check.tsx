// 文と動きの対応 (左にコード、右に型の札と値の札)
// 0 「表示すると、番号の 7 が入った値が出ます。」9 行目を明るくする。青の値のパネルに札 5 つが出る (id はピンク。型のパネルは最初から出ている)。
// 1 「型の札と値が、5 つずつそろいました。」間にすみれ色の札「5 つと 5 つ」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,230,976,407])
// 0: 型のパネル [1044,200,832,220] に札 5 つ、値のパネル [1044,490,832,220] に札 5 つ。
// 1: 札「5 つと 5 つ」 [1204,430,512,52]。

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
} from "./restore-parts";

const lines = [
  "type Member = { id: number; fullName: string; pin: string;",
  "  phone: string; joinedOn: string };",
  'const form = { fullName: "山田", pin: "4821",',
  '  phone: "0120", joinedOn: "4月" };',
  'function register(draft: Omit<Member, "id">,',
  "  id: number): Member {",
  "  return { ...draft, id };",
  "}",
  "console.log(register(form, 7));",
];
const all: Key[] = ["id", "fullName", "pin", "phone", "joinedOn"];

export default function RestoreCheck({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.4, 1.0]);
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
      <Panel top={topY} title="型 Member" color={violet} />
      {all.map((name) => (
        <TypeTag key={name} name={name} top={topY} />
      ))}
      <Panel top={bottomY} title="値 register(form, 7)" color={blue} opacity={values} />
      {all.map((name) => (
        <ValueTag key={name} name={name} top={bottomY} opacity={values} accent={name === "id"} />
      ))}
      <Banner text="5 つと 5 つ" color={violet} opacity={same} />
    </Canvas>
  );
}
