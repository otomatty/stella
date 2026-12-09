// 型だけを再公開する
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
    file: "booking-entry.ts",
    path: "予約画面の公開口",
    role: "公開口",
    lines: ['export type { BookingSlot } from "./booking-types";'],
    width: 791,
  },
  steps: [
    {
      show: ["left"],
      lit: { left: [0] },
      marks: [{ side: "left", line: 0, text: "BookingSlot", color: "#2563EB" }],
    },
    { show: ["right"], lit: { right: [0] } },
    {
      lit: { right: [0] },
      marks: [
        { side: "right", line: 0, text: "BookingSlot", color: "#2563EB" },
        { side: "right", line: 0, text: "export type", color: "#D97706" },
      ],
      links: [{ from: 0, to: 0, color: "#2563EB" }],
    },
    {
      lit: { right: [0] },
      marks: [{ side: "right", line: 0, text: '"./booking-types"', color: "#16A34A" }],
    },
  ],
};

export default function ReexportType({ beats }: MotionProps) {
  return <ModuleView beats={beats} spec={spec} />;
}
