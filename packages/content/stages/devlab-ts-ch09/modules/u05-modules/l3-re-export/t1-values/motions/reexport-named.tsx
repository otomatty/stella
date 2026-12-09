// 名前を保って再公開する
import type { MotionProps } from "../../../../../../../remotion/motions";
import { type ModuleSpec, ModuleView } from "./module-view";

const spec: ModuleSpec = {
  fontSize: 26,
  left: {
    file: "room-rules.ts",
    path: "./room-rules",
    role: "公開する側",
    lines: ["export function seatsPerRow() {", "  return 6;", "}"],
    width: 560,
  },
  right: {
    file: "booking-entry.ts",
    path: "予約画面の公開口",
    role: "公開口",
    lines: ['export { seatsPerRow } from "./room-rules";', ""],
    width: 727,
  },
  steps: [
    {
      show: ["left"],
      lit: { left: [0] },
      marks: [{ side: "left", line: 0, text: "seatsPerRow", color: "#2563EB" }],
    },
    { show: ["right"], lit: { right: [0] } },
    {
      lit: { right: [0] },
      marks: [{ side: "right", line: 0, text: "seatsPerRow", color: "#2563EB" }],
      links: [{ from: 0, to: 0, color: "#2563EB" }],
    },
    {
      lit: { right: [0] },
      clear: true,
      marks: [{ side: "left", line: 0, text: "seatsPerRow", color: "#2563EB" }],
      swaps: [
        { side: "right", line: 0, to: 'export { seatsPerRow as seatsInRow } from "./room-rules";' },
      ],
    },
    { lit: { left: [0, 1, 2], right: [0] }, links: [{ from: 0, to: 0, color: "#2563EB" }] },
  ],
};

export default function ReexportNamed({ beats }: MotionProps) {
  return <ModuleView beats={beats} spec={spec} />;
}
