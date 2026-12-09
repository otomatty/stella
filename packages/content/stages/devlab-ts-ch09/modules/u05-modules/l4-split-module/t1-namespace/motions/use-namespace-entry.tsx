// まとまりを名前付きで読む
import type { MotionProps } from "../../../../../../../remotion/motions";
import { type ModuleSpec, ModuleView } from "./module-view";

const spec: ModuleSpec = {
  fontSize: 26,
  left: {
    file: "booking-entry.ts",
    path: "予約画面の公開口",
    role: "公開口",
    lines: ['export * as roomRules from "./room-rules";'],
    width: 712,
  },
  right: {
    file: "booking-view.ts",
    path: "予約画面のファイル",
    role: "使う側",
    lines: [
      'import { roomRules } from "./booking-entry";',
      "",
      "console.log(roomRules.FLOOR_LABEL);",
    ],
    width: 743,
  },
  steps: [
    { show: ["left", "right"] },
    {
      lit: { left: [0], right: [0] },
      marks: [
        { side: "left", line: 0, text: "roomRules", color: "#16A34A" },
        { side: "right", line: 0, text: "roomRules", color: "#16A34A" },
      ],
      links: [{ from: 0, to: 0, color: "#16A34A" }],
    },
    {
      lit: { right: [2] },
      marks: [{ side: "right", line: 2, text: "roomRules", color: "#16A34A" }],
      out: ["東棟"],
    },
  ],
};

export default function UseNamespaceEntry({ beats }: MotionProps) {
  return <ModuleView beats={beats} spec={spec} />;
}
