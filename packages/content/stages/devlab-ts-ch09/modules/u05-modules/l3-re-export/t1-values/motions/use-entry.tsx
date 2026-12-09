// 公開口から使う
import type { MotionProps } from "../../../../../../../remotion/motions";
import { type ModuleSpec, ModuleView } from "./module-view";

const spec: ModuleSpec = {
  fontSize: 24,
  left: {
    file: "booking-entry.ts",
    path: "予約画面の公開口",
    role: "公開口",
    lines: [
      'export { seatsPerRow as seatsInRow } from "./room-rules";',
      'export { default as bookingHeading } from "./booking-heading";',
    ],
    width: 949,
  },
  right: {
    file: "booking-view.ts",
    path: "予約画面のファイル",
    role: "使う側",
    lines: [
      "import {",
      "  seatsInRow,",
      "  bookingHeading,",
      '} from "./booking-entry";',
      'import { seatsPerRow } from "./room-rules";',
      "console.log(seatsInRow());",
      "console.log(seatsInRow === seatsPerRow);",
      'console.log(bookingHeading("A1"));',
    ],
    width: 676,
  },
  steps: [
    { show: ["left"], lit: { left: [0, 1] } },
    {
      show: ["right"],
      lit: { left: [0, 1], right: [0, 1, 2, 3] },
      marks: [
        { side: "right", line: 1, text: "seatsInRow", color: "#D97706" },
        { side: "right", line: 2, text: "bookingHeading", color: "#16A34A" },
      ],
      links: [
        { from: 0, to: 1, color: "#D97706" },
        { from: 1, to: 2, color: "#16A34A" },
      ],
    },
    { lit: { right: [5] }, out: ["6"] },
    { lit: { right: [4, 6] }, out: ["6", "true"] },
    { lit: { right: [7] }, out: ["6", "true", "A1の予約"] },
  ],
};

export default function UseEntry({ beats }: MotionProps) {
  return <ModuleView beats={beats} spec={spec} />;
}
