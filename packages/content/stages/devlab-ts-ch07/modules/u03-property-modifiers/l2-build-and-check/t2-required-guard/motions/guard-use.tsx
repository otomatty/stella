// 文と動きの対応 (左にコード、右に図)。how の札を引き継ぎ、contact の札 (y 170) と Required の札 (y 420) を置く。
// 0 「mailForList は、まず isFull で確かめます。」2 行目を明るくし、isFull に黒の下線。contact の札 (三つの枠、mail と phone に「?」) が出る。
// 1 「true の分岐では、contact は Required で包んだ型です。」2・3 行目を明るくする。青い「true」の矢印が下へ伸び、紫の札が出る。
// 2 「だから、contact.mail は string として返せます。」3 行目を明るくし、contact.mail に青の下線。紫の札の mail の枠が青い枠になる。
// 3 「そろっていないときは、「未記入」を返します。」5 行目を明るくする。紫の札が薄くなる。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: contact の札 [1044,170,832,190]、「?」 [1458,230,44,44]・[1726,230,44,44]。
// 1: 0 に矢印 [1112,362,16,56]、「true」 [1150,375,100,30]、紫の札 [1044,420,832,190]。
// 2: 1 に青い枠 [1336,480,248,110]。
// 3: 紫の札が薄くなる。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Badge,
  CardFrame,
  GuardCode,
  Mono,
  PlanCanvas,
  Slot,
  blue,
  ink,
  slotNames,
  slotX,
  useMotionTime,
  violet,
} from "./guard-parts";

const lines = [
  "function mailForList(contact: Contact): string {",
  "  if (isFull(contact)) {",
  "    return contact.mail;",
  "  }",
  '  return "未記入";',
  "}",
];
const types = ["string", "string", "string"] as const;
const Y_A = 170;
const Y_B = 420;

export default function GuardUse({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 0.9, 0.9, 0.8]);
  const first = progress(0);
  const arrow = progress(1, 0, 0.4);
  const required = progress(1, 0.3, 0.7);
  const ring = progress(2);
  const dim = progress(3, 0, 0.5);
  const end = Y_A + 192 + (Y_B - 2 - (Y_A + 192)) * arrow;
  return (
    <PlanCanvas>
      <GuardCode
        time={time}
        lines={lines}
        fontSize={26}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [1, 2] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [4] },
        ]}
        underlines={[
          { line: 1, text: "isFull", color: ink, from: beats[0].start, to: beats[1].start },
          { line: 2, text: "contact.mail", color: blue, from: beats[2].start, to: beats[3].start },
        ]}
      />
      <CardFrame y={Y_A} color={ink} name="contact" tail=": Contact" opacity={first} />
      {slotNames.map((name, index) => (
        <Slot key={name} index={index} y={Y_A} name={name} value={types[index]} opacity={first} />
      ))}
      {[1, 2].map((index) => (
        <Badge key={index} index={index} y={Y_A} progress={first} />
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
      <g opacity={required * (1 - 0.65 * dim)}>
        <CardFrame y={Y_B} color={violet} name="contact" tail=": Required<Contact>" />
        {slotNames.map((name, index) => (
          <Slot key={name} index={index} y={Y_B} name={name} value={types[index]} />
        ))}
        <rect
          x={slotX(1) - 4}
          y={Y_B + 56}
          width={256}
          height={118}
          rx={18}
          fill="none"
          stroke={blue}
          strokeWidth={5}
          opacity={ring}
        />
      </g>
    </PlanCanvas>
  );
}
