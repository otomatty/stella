// 表示を分けて読み込む
import type { MotionProps } from "../../../../../../../remotion/motions";
import { type ModuleSpec, ModuleView } from "./module-view";

const spec: ModuleSpec = {
  fontSize: 22,
  left: {
    file: "booking-caption.ts",
    path: "./booking-caption",
    role: "公開する側",
    lines: [
      "export default function captionForSlot(roomCode: string) {",
      "  return `${roomCode}の予約`;",
      "}",
    ],
    width: 822,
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
    width: 848,
  },
  steps: [
    {
      show: ["left"],
      lit: { left: [0] },
      marks: [{ side: "left", line: 0, text: "captionForSlot", color: "#D97706" }],
    },
    {
      show: ["right"],
      lit: { left: [0], right: [1] },
      marks: [{ side: "right", line: 1, text: "captionForSlot", color: "#D97706" }],
      links: [{ from: 0, to: 1, color: "#D97706" }],
    },
    {
      lit: { right: [7] },
      marks: [{ side: "right", line: 7, text: "captionForSlot", color: "#D97706" }],
    },
  ],
};

export default function SplitCaption({ beats }: MotionProps) {
  return <ModuleView beats={beats} spec={spec} />;
}
