// 規則を分けて読み込む
import type { MotionProps } from "../../../../../../../remotion/motions";
import { type ModuleSpec, ModuleView } from "./module-view";

const spec: ModuleSpec = {
  fontSize: 26,
  left: {
    file: "booking-rules.ts",
    path: "./booking-rules",
    role: "公開する側",
    lines: ["export const MAX_PER_DAY = 2;"],
    width: 560,
  },
  right: {
    file: "booking-slots.ts",
    path: "./booking-slots",
    role: "使う側",
    lines: [
      'import { MAX_PER_DAY } from "./booking-rules";',
      'import captionForSlot from "./booking-caption";',
      "",
      "export type BookingSlot = { roomCode: string };",
      "",
      "export function bookingCaptions(slots: BookingSlot[]) {",
      "  const first = slots.slice(0, MAX_PER_DAY);",
      "  return first.map((slot) => captionForSlot(slot.roomCode));",
      "}",
    ],
    width: 992,
  },
  steps: [
    {
      show: ["left"],
      lit: { left: [0] },
      marks: [{ side: "left", line: 0, text: "MAX_PER_DAY", color: "#2563EB" }],
    },
    { show: ["right"], lit: { right: [3, 5] } },
    {
      lit: { left: [0], right: [0] },
      marks: [{ side: "right", line: 0, text: "MAX_PER_DAY", color: "#2563EB" }],
      links: [{ from: 0, to: 0, color: "#2563EB" }],
    },
    {
      lit: { right: [6] },
      marks: [{ side: "right", line: 6, text: "MAX_PER_DAY", color: "#2563EB" }],
    },
  ],
};

export default function SplitRules({ beats }: MotionProps) {
  return <ModuleView beats={beats} spec={spec} />;
}
