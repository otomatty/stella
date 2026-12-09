// 公開された値をまとめて読む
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
    file: "booking-view.ts",
    path: "予約画面のファイル",
    role: "使う側",
    lines: [
      'import * as roomRules from "./room-rules";',
      "",
      "console.log(roomRules.FLOOR_LABEL);",
      "console.log(roomRules.seatsPerRow());",
    ],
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
    {
      lit: { right: [2, 3] },
      marks: [
        { side: "right", line: 2, text: "FLOOR_LABEL", color: "#2563EB" },
        { side: "right", line: 3, text: "seatsPerRow", color: "#D97706" },
      ],
      out: ["東棟", "6"],
    },
  ],
};

export default function NamespaceImport({ beats }: MotionProps) {
  return <ModuleView beats={beats} spec={spec} />;
}
