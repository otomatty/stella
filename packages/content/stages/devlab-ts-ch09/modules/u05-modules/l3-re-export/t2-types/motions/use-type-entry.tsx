// 公開口から型を使う
import type { MotionProps } from "../../../../../../../remotion/motions";
import { type ModuleSpec, ModuleView } from "./module-view";

const spec: ModuleSpec = {
  fontSize: 24,
  left: {
    file: "booking-entry.ts",
    path: "予約画面の公開口",
    role: "公開口",
    lines: ['export type { BookingSlot } from "./booking-types";'],
    width: 791,
  },
  right: {
    file: "booking-view.ts",
    path: "予約画面のファイル",
    role: "使う側",
    lines: [
      'import type { BookingSlot } from "./booking-entry";',
      "",
      'const slot: BookingSlot = { roomCode: "A1" };',
      "console.log(slot.roomCode);",
    ],
    width: 791,
  },
  steps: [
    { show: ["left", "right"] },
    {
      lit: { left: [0], right: [0] },
      marks: [{ side: "right", line: 0, text: "BookingSlot", color: "#2563EB" }],
      links: [{ from: 0, to: 0, color: "#2563EB" }],
    },
    {
      lit: { right: [2] },
      marks: [{ side: "right", line: 2, text: "BookingSlot", color: "#2563EB" }],
    },
    { lit: { right: [3] }, out: ["A1"] },
  ],
};

export default function UseTypeEntry({ beats }: MotionProps) {
  return <ModuleView beats={beats} spec={spec} />;
}
