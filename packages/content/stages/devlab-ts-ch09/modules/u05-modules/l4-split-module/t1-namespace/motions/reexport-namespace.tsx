// まとまりのまま再公開する
import type { MotionProps } from "../../../../../../../remotion/motions";
import { type ModuleSpec, ModuleView } from "./module-view";

const spec: ModuleSpec = {
  fontSize: 26,
  left: {
    file: "room-rules.ts",
    path: "./room-rules",
    role: "公開する側",
    lines: [
      'export const FLOOR_LABEL = "東棟";',
      "",
      "export function seatsPerRow() {",
      "  return 6;",
      "}",
    ],
    width: 576,
  },
  right: {
    file: "booking-entry.ts",
    path: "予約画面の公開口",
    role: "公開口",
    lines: ['export * as roomRules from "./room-rules";'],
    width: 712,
  },
  steps: [
    {
      show: ["left"],
      lit: { left: [0, 2] },
      marks: [
        { side: "left", line: 0, text: "FLOOR_LABEL", color: "#2563EB" },
        { side: "left", line: 2, text: "seatsPerRow", color: "#D97706" },
      ],
    },
    { show: ["right"], lit: { right: [0] } },
    {
      lit: { right: [0] },
      marks: [{ side: "right", line: 0, text: "roomRules", color: "#16A34A" }],
    },
    {
      lit: { left: [0, 2], right: [0] },
      links: [
        { from: 0, to: 0, color: "#2563EB", dy: -8 },
        { from: 2, to: 0, color: "#D97706", dy: 8 },
      ],
    },
  ],
};

export default function ReexportNamespace({ beats }: MotionProps) {
  return <ModuleView beats={beats} spec={spec} />;
}
