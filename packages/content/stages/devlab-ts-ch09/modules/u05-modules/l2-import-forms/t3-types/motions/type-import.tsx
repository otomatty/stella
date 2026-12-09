// 型を公開して読み込む
import type { MotionProps } from "../../../../../../../remotion/motions";
import { type ModuleSpec, ModuleView } from "./module-view";

const spec: ModuleSpec = {
  fontSize: 24,
  left: {
    file: "booking-types.ts",
    path: "./booking-types",
    role: "公開する側",
    lines: [
      "export type BookingSlot = { roomCode: string };",
      "",
      'export const FIRST_SLOT: BookingSlot = { roomCode: "A1" };',
    ],
    width: 892,
  },
  right: {
    file: "booking-view.ts",
    path: "予約画面のファイル",
    role: "使う側",
    lines: [
      'import type { BookingSlot } from "./booking-types";',
      "",
      'const slot: BookingSlot = { roomCode: "A1" };',
      "console.log(slot.roomCode);",
    ],
    width: 791,
  },
  steps: [
    {
      show: ["left"],
      lit: { left: [0] },
      marks: [{ side: "left", line: 0, text: "BookingSlot", color: "#2563EB" }],
    },
    {
      lit: { left: [0] },
      marks: [{ side: "left", line: 0, text: "export type", color: "#D97706" }],
    },
    {
      show: ["right"],
      lit: { left: [0], right: [0] },
      marks: [
        { side: "right", line: 0, text: "BookingSlot", color: "#2563EB" },
        { side: "right", line: 0, text: "import type", color: "#D97706" },
      ],
      links: [{ from: 0, to: 0, color: "#2563EB" }],
    },
    {
      lit: { right: [2] },
      marks: [{ side: "right", line: 2, text: "BookingSlot", color: "#2563EB" }],
    },
    { lit: { right: [3] }, out: ["A1"] },
  ],
};

export default function TypeImport({ beats }: MotionProps) {
  return <ModuleView beats={beats} spec={spec} />;
}
