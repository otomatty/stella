// 文と動きの対応 (左にコード、右に型の札と値の札。型のパネルは前の場面から出たまま)
// 0 「本体は、スプレッド構文で会員の値を写して返します。」4 行目を明るくし、...member に青の下線。青の値のパネルが出る (5 つ)。
// 1 「この書き方でも、型検査は通ります。」4 行目のまま。間にすみれ色の札「型検査は通る」が出る。
// 2 「ところが、表示すると pin が残っています。」6 行目を明るくする。値のパネルの pin の札がピンクになる。
// 3 「Omit が変えるのは、型だけです。」3 行目を明るくし Omit に下線。間の札がピンクの「型だけが変わる」に替わる。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,260,976,290]、1 行 39px)
// 0: 型のパネル [1044,200,832,220]、値のパネル [1044,490,832,220]、5 つの札 (pin は [1600,552,250,60])。
// 1: 札「型検査は通る」 [1204,430,512,52]。
// 2: pin の札 [1600,552,250,60] がピンク。
// 3: 札「型だけが変わる」 [1204,430,512,52]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Banner,
  blue,
  bottomY,
  Canvas,
  type Key,
  Panel,
  pink,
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
  "  return { ...member };",
  "}",
  "console.log(toCard(yamada));",
];
const kept: Key[] = ["id", "fullName", "phone", "joinedOn"];
const all: Key[] = ["id", "fullName", "pin", "phone", "joinedOn"];

export default function OmitWrongSpread({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.0, 0.8, 1.0, 0.8]);
  const valuePanel = progress(0, 0.3, 0.8);
  const passed = progress(1, 0.1, 0.5);
  const hot = progress(2, 0.2, 0.6);
  const only = progress(3, 0.1, 0.5);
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
          { at: -0.3, lines: [2] },
          { at: beats[0].start, lines: [3] },
          { at: beats[2].start, lines: [5] },
          { at: beats[3].start, lines: [2] },
        ]}
        underlines={[
          { line: 3, text: "...member", color: blue, from: beats[0].start, to: beats[2].start },
          { line: 2, text: 'Omit<Member, "pin">', color: violet, from: beats[3].start },
        ]}
      />
      <Panel top={topY} title='型 Omit<Member, "pin">' color={violet} />
      {kept.map((name) => (
        <TypeTag key={name} name={name} top={topY} />
      ))}
      <TypeTag name="pin" top={topY} ghost />
      <Panel top={bottomY} title="値 toCard(yamada)" color={blue} opacity={valuePanel} />
      {all.map((name) => (
        <ValueTag
          key={name}
          name={name}
          top={bottomY}
          opacity={valuePanel}
          hot={name === "pin" ? hot : 0}
        />
      ))}
      <Banner text="型検査は通る" color={violet} opacity={passed * (1 - only)} />
      <Banner text="型だけが変わる" color={pink} opacity={only} />
    </Canvas>
  );
}
