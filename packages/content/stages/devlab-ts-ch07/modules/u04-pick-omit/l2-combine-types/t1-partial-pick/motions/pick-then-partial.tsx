// 文と動きの対応 (左にコード、右に型の札)。動画の文は 5 つ。
// 0 「コードでは、会員の情報は Member 型です。」1・2 行目を明るくする。灰色の Member のパネルに札 6 つが出る。
// 1 「氏名とメールだけを、Pick で取り出します。」3 行目を明るくし、Pick にすみれ色の下線。fullName と mail の札が
//   すみれ色のパネルへ移り、もとの札は薄くなる。
// 2 「取り出した項目に、Partial を重ねます。」3 行目の Partial にピンクの下線。ピンクのパネルが出て、同じ 2 枚の札が下へ写る。
// 3 「氏名にもメールにも、省略できる印が付きます。」2 枚の札の名前に「?」が付き、角にピンクの「?」の印が順に出る。
// 4 「この型に、名前 Edit を付けます。」3 行目の Edit にすみれ色の下線。ピンクのパネルの右上に Edit の札が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,300,976,329]、1 行 39px)
// 0: Member のパネル [1044,150,832,220]、札は 3 列 2 行。
// 1: Pick のパネル [1044,410,832,150]、札 [1068,472,250,60]・[1334,472,250,60]。
// 2: Partial のパネル [1044,600,832,150]、札 [1068,662,250,60]・[1334,662,250,60]。
// 3: 「?」の印 [1298,662,40,40]・[1564,662,40,40]。
// 4: Edit の札 [1700,670,160,44]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Canvas,
  cell,
  type Key,
  memberCell,
  memberKeys,
  Panel,
  pink,
  TypeTag,
  useMotionTime,
  violet,
} from "./edit-parts";

const lines = [
  "type Member = { id: number; fullName: string; mail: string;",
  "  pin: string; phone: string; joinedOn: string };",
  'type Edit = Partial<Pick<Member, "fullName" | "mail">>;',
  "function applyEdit(member: Member, edit: Edit): Member {",
  "  return { ...member, ...edit };",
  "}",
  'console.log(applyEdit(yamada, { mail: "b@town.jp" }));',
];
const picked: Key[] = ["fullName", "mail"];
const memberTop = 150;
const pickTop = 410;
const partialTop = 600;
const grey = "#6B6B75";

export default function PickThenPartial({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.0, 1.2, 1.2, 1.4, 1.0]);
  const member = progress(0, 0.3, 0.8);
  const pick = progress(1, 0.2, 1.0);
  const partial = progress(2, 0.2, 1.0);
  const badge = (index: number) => progress(3, 0.5 * index, 0.5 * index + 0.4);
  const edit = progress(4, 0.2, 0.7);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={300}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1] },
          { at: beats[1].start, lines: [2] },
        ]}
        underlines={[
          { line: 2, text: "Pick", color: violet, from: beats[1].start, to: beats[2].start },
          { line: 2, text: "Partial", color: pink, from: beats[2].start, to: beats[4].start },
          { line: 2, text: "Edit", color: violet, from: beats[4].start },
        ]}
      />
      <Panel top={memberTop} height={220} title="Member" color={grey} opacity={member} />
      {memberKeys.map((name) => {
        const { x, y } = memberCell(name, memberTop);
        const faded = 1 - 0.7 * pick;
        return (
          <TypeTag key={name} name={name} x={x} y={y} stroke={grey} opacity={member * faded} />
        );
      })}
      <Panel
        top={pickTop}
        height={150}
        title='Pick<Member, "fullName" | "mail">'
        color={violet}
        opacity={pick}
      />
      {picked.map((name, index) => {
        const from = memberCell(name, memberTop);
        const to = cell(index, 0, pickTop);
        return (
          <TypeTag
            key={name}
            name={name}
            x={from.x + (to.x - from.x) * pick}
            y={from.y + (to.y - from.y) * pick}
            opacity={pick > 0 ? 1 : 0}
          />
        );
      })}
      <Panel
        top={partialTop}
        height={150}
        title='Partial<Pick<Member, "fullName" | "mail">>'
        color={pink}
        opacity={partial}
      />
      {picked.map((name, index) => {
        const from = cell(index, 0, pickTop);
        const to = cell(index, 0, partialTop);
        return (
          <TypeTag
            key={name}
            name={name}
            x={from.x + (to.x - from.x) * partial}
            y={from.y + (to.y - from.y) * partial}
            optional={badge(index)}
            opacity={partial > 0 ? 1 : 0}
          />
        );
      })}
      <g opacity={edit}>
        <rect x={1700} y={670} width={160} height={44} rx={22} fill={violet} />
        <text
          x={1780}
          y={692}
          fontSize={26}
          fontWeight={700}
          fontFamily="'JetBrains Mono', 'Noto Sans JP'"
          textAnchor="middle"
          dominantBaseline="central"
          fill="#FFFFFF"
        >
          Edit
        </text>
      </g>
    </Canvas>
  );
}
