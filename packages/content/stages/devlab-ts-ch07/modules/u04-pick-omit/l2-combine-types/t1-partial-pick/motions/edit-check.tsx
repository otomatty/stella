// 文と動きの対応 (左にコード、右に値の札)。コードは前の場面と同じ。
// 0 「呼ぶときは、変えたいメールだけを渡します。」7 行目を明るくし、渡す値に青の下線。青のパネル edit が出て、
//   mail の札 (青) と、破線の fullName の札が並ぶ。
// 1 「氏名を書かなくても、型検査は通ります。」4 行目を明るくし、edit の型 Edit にすみれ色の下線。破線の fullName の札がピンクの枠になる。
// 2 「関数の中では、会員の値の上に、渡した項目を重ねます。」5 行目を明るくし、...member と ...edit に青の下線。
//   青のパネルの戻り値が出て、会員の値の札 6 つが並ぶ。
// 3 「氏名はそのまま、メールだけが新しくなりました。」7 行目を明るくする。戻り値の mail の札が a@town.jp から b@town.jp に変わり、ピンクの枠が付く。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,300,976,329]、1 行 39px)
// 0: edit のパネル [1044,150,832,150]、mail の札 [1334,212,250,60]、破線の札 [1068,212,250,60]。
// 1: 破線の札 [1068,212,250,60] がピンクの枠。
// 2: 戻り値のパネル [1044,360,832,220]、札は 3 列 2 行。
// 3: mail の札 [1334,422,250,60] がピンクの枠。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  baseValue,
  blue,
  Canvas,
  cell,
  memberCell,
  memberKeys,
  Panel,
  pink,
  useMotionTime,
  ValueTag,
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
const editTop = 150;
const resultTop = 360;
const newMail = '"b@town.jp"';

export default function EditCheck({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.2, 1.0, 1.4, 1.2]);
  const give = progress(0, 0.3, 0.9);
  const ring = progress(1, 0.2, 0.6);
  const result = progress(2, 0.5, 1.2);
  const swap = progress(3, 0.3, 0.8);
  const mail = cell(1, 0, editTop);
  const none = cell(0, 0, editTop);
  const mailInResult = memberCell("mail", resultTop);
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
          { at: beats[0].start, lines: [6] },
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [4] },
          { at: beats[3].start, lines: [6] },
        ]}
        underlines={[
          {
            line: 6,
            text: '{ mail: "b@town.jp" }',
            color: blue,
            from: beats[0].start,
            to: beats[1].start,
          },
          { line: 3, text: "Edit", color: violet, from: beats[1].start, to: beats[2].start },
          { line: 4, text: "...member", color: blue, from: beats[2].start, to: beats[3].start },
          { line: 4, text: "...edit", color: blue, from: beats[2].start, to: beats[3].start },
        ]}
      />
      <Panel top={editTop} height={150} title="引数 edit" color={blue} opacity={give} />
      <ValueTag name="fullName" x={none.x} y={none.y} dashed hot={ring} opacity={give} />
      <ValueTag name="mail" x={mail.x} y={mail.y} value={newMail} opacity={give} />
      <Panel top={resultTop} height={220} title="戻り値" color={blue} opacity={result} />
      {memberKeys
        .filter((name) => name !== "mail")
        .map((name) => {
          const { x, y } = memberCell(name, resultTop);
          return <ValueTag key={name} name={name} x={x} y={y} opacity={result} />;
        })}
      <ValueTag
        name="mail"
        x={mailInResult.x}
        y={mailInResult.y}
        value={baseValue.mail}
        opacity={result * (1 - swap)}
      />
      <ValueTag
        name="mail"
        x={mailInResult.x}
        y={mailInResult.y}
        value={newMail}
        hot={swap}
        opacity={swap}
      />
      <rect
        x={mailInResult.x - 8}
        y={mailInResult.y - 8}
        width={266}
        height={76}
        rx={20}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={swap}
      />
    </Canvas>
  );
}
