// 既定の公開を受け取る
import type { MotionProps } from "../../../../../../../remotion/motions";
import { type ModuleSpec, ModuleView } from "./module-view";

const spec: ModuleSpec = {
  fontSize: 26,
  left: {
    file: "booking-heading.ts",
    path: "./booking-heading",
    role: "公開する側",
    lines: [
      "function bookingHeading(roomCode: string) {",
      "  return `${roomCode}の予約`;",
      "}",
      "",
      "export default bookingHeading;",
    ],
    width: 727,
  },
  right: {
    file: "booking-list.ts",
    path: "予約一覧のファイル",
    role: "使う側",
    lines: [
      'import headingForBooking from "./booking-heading";',
      "",
      'console.log(headingForBooking("A1"));',
    ],
    width: 836,
  },
  steps: [
    {
      show: ["left"],
      lit: { left: [0, 1, 2] },
      marks: [{ side: "left", line: 0, text: "bookingHeading", color: "#2563EB" }],
    },
    {
      lit: { left: [4] },
      marks: [{ side: "left", line: 4, text: "bookingHeading", color: "#2563EB" }],
    },
    {
      show: ["right"],
      lit: { right: [0] },
      marks: [{ side: "right", line: 0, text: "headingForBooking", color: "#2563EB" }],
    },
    { lit: { left: [4], right: [0] }, links: [{ from: 4, to: 0, color: "#2563EB" }] },
    {
      lit: { right: [2] },
      marks: [{ side: "right", line: 2, text: "headingForBooking", color: "#2563EB" }],
      out: ["A1の予約"],
    },
  ],
};

export default function DefaultImport({ beats }: MotionProps) {
  return <ModuleView beats={beats} spec={spec} />;
}
