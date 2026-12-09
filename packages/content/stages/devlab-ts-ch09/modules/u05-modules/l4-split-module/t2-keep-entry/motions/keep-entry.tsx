// 元の公開口を保つ
import type { MotionProps } from "../../../../../../../remotion/motions";
import { type ModuleSpec, ModuleView } from "./module-view";

const spec: ModuleSpec = {
  fontSize: 22,
  left: {
    file: "booking-entry.ts",
    path: "./booking-entry",
    role: "公開口",
    lines: [
      'export { MAX_PER_DAY } from "./booking-rules";',
      'export { default as captionForSlot } from "./booking-caption";',
      'export { bookingCaptions } from "./booking-slots";',
      'export type { BookingSlot } from "./booking-slots";',
    ],
    width: 875,
  },
  right: {
    file: "booking-view.ts",
    path: "予約画面のファイル",
    role: "使う側",
    lines: [
      'import { captionForSlot } from "./booking-entry";',
      "",
      'console.log(captionForSlot("A1"));',
    ],
    width: 703,
  },
  steps: [
    { show: ["left"], lit: { left: [0, 1, 2, 3] } },
    {
      lit: { left: [0] },
      marks: [{ side: "left", line: 0, text: "MAX_PER_DAY", color: "#2563EB" }],
    },
    {
      lit: { left: [1] },
      marks: [{ side: "left", line: 1, text: "captionForSlot", color: "#D97706" }],
    },
    {
      lit: { left: [2, 3] },
      marks: [
        { side: "left", line: 2, text: "bookingCaptions", color: "#16A34A" },
        { side: "left", line: 3, text: "BookingSlot", color: "#16A34A" },
      ],
    },
    {
      show: ["right"],
      lit: { left: [1], right: [0] },
      marks: [{ side: "right", line: 0, text: "captionForSlot", color: "#D97706" }],
      links: [{ from: 1, to: 0, color: "#D97706" }],
    },
    { lit: { right: [2] }, out: ["A1の予約"] },
  ],
};

export default function KeepEntry({ beats }: MotionProps) {
  return <ModuleView beats={beats} spec={spec} />;
}
