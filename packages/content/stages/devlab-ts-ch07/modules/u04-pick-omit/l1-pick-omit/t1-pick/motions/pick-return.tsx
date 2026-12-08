// 文と動きの対応 (左にコード、右に値の札)
// 0 「コードでは、会員の情報は引数 member です。」4 行目を明るくし、member に青の下線。青の値のパネルに札 5 つが出る。
// 1 「戻り値の型は、貸出カード用の型です。」4 行目を明るくする。すみれ色の戻り値のパネルが空で出る。
// 2 「番号と氏名を、member から取って返します。」5 行目を書き入れ、明るくする。id と fullName の札が下のパネルへ写る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,230,976,273]、1 行 39px)
// 0: 上のパネル [1044,200,832,220] に札 5 つ。
// 1: 下のパネル [1044,490,832,220]。
// 2: 下の札 2 つ ([1068,552,250,60]・[1334,552,250,60])。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  bottomY,
  Canvas,
  type Key,
  Panel,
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
  "",
  "}",
  "console.log(toLoanCard(yamada));",
];
const all: Key[] = ["id", "fullName", "pin", "phone", "joinedOn"];
const picked: Key[] = ["id", "fullName"];

export default function PickReturn({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.0, 1.0, 1.2]);
  const top = progress(0, 0.3, 0.8);
  const bottom = progress(1, 0.3, 0.8);
  const moved = progress(2, 0.3, 1.0);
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
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [4] },
        ]}
        swaps={[
          {
            line: 4,
            to: "  return { id: member.id, fullName: member.fullName };",
            at: beats[2].start + 0.2,
          },
        ]}
        underlines={[
          { line: 3, text: "member", color: blue, from: beats[0].start, to: beats[1].start },
        ]}
      />
      <Panel top={topY} title="値 member" color={blue} opacity={top} />
      {all.map((name) => (
        <ValueTag key={name} name={name} top={topY} opacity={top} />
      ))}
      <Panel top={bottomY} title="戻り値 LoanCard" color={violet} opacity={bottom} />
      {picked.map((name) => (
        <ValueTag
          key={name}
          name={name}
          top={bottomY}
          fromTop={topY}
          move={moved}
          opacity={moved > 0 ? 1 : 0}
        />
      ))}
    </Canvas>
  );
}
