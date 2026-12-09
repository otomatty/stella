// 既定の値を再公開する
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
    file: "booking-entry.ts",
    path: "予約画面の公開口",
    role: "公開口",
    lines: ['export { seatsPerRow as seatsInRow } from "./room-rules";', ""],
    width: 946,
  },
  steps: [
    {
      show: ["left"],
      lit: { left: [4] },
      marks: [{ side: "left", line: 4, text: "bookingHeading", color: "#2563EB" }],
    },
    { show: ["right"], lit: { right: [0] } },
    {
      lit: { right: [1] },
      marks: [{ side: "right", line: 1, text: "default", color: "#D97706" }],
      swaps: [
        {
          side: "right",
          line: 1,
          to: 'export { default as bookingHeading } from "./booking-heading";',
        },
      ],
    },
    {
      lit: { left: [4], right: [1] },
      marks: [{ side: "right", line: 1, text: "bookingHeading", color: "#2563EB" }],
      links: [{ from: 4, to: 1, color: "#2563EB" }],
    },
  ],
};

export default function ReexportDefault({ beats }: MotionProps) {
  return <ModuleView beats={beats} spec={spec} />;
}
