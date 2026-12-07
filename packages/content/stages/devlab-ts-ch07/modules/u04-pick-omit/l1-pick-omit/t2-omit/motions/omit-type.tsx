// 文と動きの対応 (左にコード、右に型の札)
// 0 「戻り値の型には、pin の枠がない型を使います。」3 行目を明るくする。すみれ色の型のパネルが出る。札 4 つと、ピンクの破線の pin の跡。
// 1 (term) 「pin を除いた型は、Omit で書きます。」用語は beats に入らないので、0 の文が終わってから、
//   3 行目の Omit<Member, "pin"> にすみれ色の下線を引く。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,260,976,290]、1 行 39px)
// 0: 型のパネル [1044,200,832,220]、pin の跡 [1600,262,250,60]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Canvas, type Key, Panel, TypeTag, topY, useMotionTime, violet } from "./omit-parts";

const lines = [
  "type Member = { id: number; fullName: string; pin: string;",
  "  phone: string; joinedOn: string };",
  'function toCard(member: Member): Omit<Member, "pin"> {',
  "  return { ...member };",
  "}",
  "console.log(toCard(yamada));",
];
const kept: Key[] = ["id", "fullName", "phone", "joinedOn"];

export default function OmitType({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.4]);
  const panel = progress(0, 0.4, 0.9);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={260}
        width={976}
        fontSize={26}
        time={time}
        lit={[{ at: beats[0].start, lines: [2] }]}
        underlines={[
          { line: 2, text: 'Omit<Member, "pin">', color: violet, from: beats[0].end + 0.3 },
        ]}
      />
      <Panel top={topY} title='型 Omit<Member, "pin">' color={violet} opacity={panel} />
      {kept.map((name) => (
        <TypeTag key={name} name={name} top={topY} opacity={panel} />
      ))}
      <TypeTag name="pin" top={topY} opacity={panel} ghost />
    </Canvas>
  );
}
