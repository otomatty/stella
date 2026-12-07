// 文と動きの対応 (左にコード、右に図)。動画の文は 5 つ。
// 0 「コードでは、連絡先は Contact 型です。」1〜3 行目を明るくし、Contact の札 (三つの枠に名前と型) を出す。mail と phone にピンクの「?」。
// 1 「isFull は、mail と phone が両方あるときだけ true を返します。」5・6 行目を明るくし、青い下線。mail と phone の枠に青いチェック。
// 2 「戻り値の型に、contact is と Required で包んだ Contact を書きます。」4 行目を明るくし、Required<Contact> に紫の下線。
//   Contact の札から青い「true」の矢印が下へ伸び、紫の Required<Contact> の札 (「?」なし) が出る。
// 3 「確認が true なら、contact はこの型として扱われます。」紫の札がピンクの枠で囲まれる。
// 4 「前に学んだ input is number と、型の部分だけが違います。」図の下に input is number と contact is Required<Contact> の 2 行が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,180,1000,約 310])
// 0: Contact の札 [1044,170,832,190]、「?」 [1458,230,44,44]・[1726,230,44,44]。
// 1: 0 にチェック [1530,290,40,40]・[1798,290,40,40]。
// 2: 矢印 [1112,362,16,56]、「true」 [1150,375,100,30]、Required<Contact> の札 [1044,420,832,190]。
// 3: 囲み [1036,412,848,206]。
// 4: 「input is number」 [1068,690,300,40]、矢印 [1100,735,16,36]、「contact is Required<Contact>」 [1068,790,520,40]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Badge,
  CardFrame,
  GuardCode,
  Mono,
  PlanCanvas,
  Slot,
  Tick,
  blue,
  ink,
  slotNames,
  useMotionTime,
  violet,
} from "./guard-parts";

const lines = [
  "type Contact = {",
  "  fullName: string; mail?: string; phone?: string;",
  "};",
  "function isFull(contact: Contact): contact is Required<Contact> {",
  "  const { mail, phone } = contact;",
  "  return mail !== undefined && phone !== undefined;",
  "}",
];
const types = ["string", "string", "string"] as const;
const mute = "#6B6B75";
const Y_A = 170;
const Y_B = 420;

export default function GuardHow({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.6, 0.8, 0.9, 0.8, 0.8]);
  const contact = progress(0);
  const badge = (index: number) => progress(0, 0.4 * index, 0.4 * index + 0.4);
  const tick = (index: number) => progress(1, 0.4 * index, 0.4 * index + 0.4);
  const arrow = progress(2, 0, 0.4);
  const required = progress(2, 0.3, 0.7);
  const ring = progress(3);
  const recall = progress(4, 0, 0.4);
  const recall2 = progress(4, 0.4, 0.8);
  const end = Y_A + 192 + (Y_B - 2 - (Y_A + 192)) * arrow;
  return (
    <PlanCanvas>
      <GuardCode
        time={time}
        lines={lines}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2] },
          { at: beats[1].start, lines: [4, 5] },
          { at: beats[2].start, lines: [3] },
        ]}
        underlines={[
          {
            line: 5,
            text: "mail !== undefined && phone !== undefined",
            color: blue,
            from: beats[1].start,
            to: beats[2].start,
          },
          {
            line: 3,
            text: "Required<Contact>",
            color: violet,
            from: beats[2].start,
          },
        ]}
      />
      <CardFrame y={Y_A} color={ink} name="Contact" opacity={contact} />
      {slotNames.map((name, index) => (
        <Slot key={name} index={index} y={Y_A} name={name} value={types[index]} opacity={contact} />
      ))}
      {[1, 2].map((index) => (
        <g key={index}>
          <Badge index={index} y={Y_A} progress={badge(index - 1) * contact} />
          <Tick index={index} y={Y_A} progress={tick(index - 1)} />
        </g>
      ))}
      <g
        opacity={arrow > 0 ? 1 : 0}
        fill="none"
        stroke={blue}
        strokeWidth={6}
        strokeLinecap="round"
      >
        <path d={`M1120 ${Y_A + 192} V ${end}`} />
        <path
          d={`M1108 ${end - 14} L1120 ${end} L1132 ${end - 14}`}
          opacity={arrow > 0.9 ? 1 : 0}
        />
      </g>
      <Mono x={1150} y={Y_A + 222} size={28} fill={blue} opacity={arrow}>
        true
      </Mono>
      <CardFrame y={Y_B} color={violet} name="Required<Contact>" opacity={required} glow={ring} />
      {slotNames.map((name, index) => (
        <Slot
          key={name}
          index={index}
          y={Y_B}
          name={name}
          value={types[index]}
          opacity={required}
        />
      ))}
      <Mono x={1068} y={710} size={30} fill={mute} opacity={recall}>
        input is number
      </Mono>
      <g opacity={recall2} fill="none" stroke={mute} strokeWidth={5} strokeLinecap="round">
        <path d="M1100 740 V 778" />
        <path d="M1090 766 L1100 778 L1110 766" />
      </g>
      <Mono x={1068} y={810} size={30} fill={violet} opacity={recall2}>
        contact is Required&lt;Contact&gt;
      </Mono>
    </PlanCanvas>
  );
}
