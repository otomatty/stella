// 境目で名前を付け替える
import type { MotionProps } from "../../../../../../../remotion/motions";
import { type ModuleSpec, ModuleView } from "./module-view";

const spec: ModuleSpec = {
  fontSize: 24,
  left: {
    file: "room-rules.ts",
    path: "./room-rules",
    role: "公開する側",
    lines: ["const internalCapacity = 6;", "", "export { internalCapacity as reservedSeats };"],
    width: 704,
  },
  right: {
    file: "booking-view.ts",
    path: "予約画面のファイル",
    role: "使う側",
    lines: [
      'import { reservedSeats as seatsForBooking } from "./room-rules";',
      "",
      "console.log(seatsForBooking);",
    ],
    width: 978,
  },
  steps: [
    {
      show: ["left"],
      lit: { left: [0] },
      marks: [{ side: "left", line: 0, text: "internalCapacity", color: "#2563EB" }],
    },
    {
      lit: { left: [2] },
      marks: [
        { side: "left", line: 2, text: "internalCapacity", color: "#2563EB" },
        { side: "left", line: 2, text: "reservedSeats", color: "#D97706" },
      ],
    },
    {
      show: ["right"],
      lit: { left: [2], right: [0] },
      marks: [{ side: "right", line: 0, text: "reservedSeats", color: "#D97706" }],
      links: [{ from: 2, to: 0, color: "#D97706" }],
    },
    {
      lit: { right: [0] },
      marks: [{ side: "right", line: 0, text: "seatsForBooking", color: "#16A34A" }],
    },
    {
      lit: { right: [2] },
      marks: [{ side: "right", line: 2, text: "seatsForBooking", color: "#16A34A" }],
      out: ["6"],
    },
    { lit: { left: [2], right: [0, 2] } },
  ],
};

export default function RenameAcross({ beats }: MotionProps) {
  return <ModuleView beats={beats} spec={spec} />;
}
