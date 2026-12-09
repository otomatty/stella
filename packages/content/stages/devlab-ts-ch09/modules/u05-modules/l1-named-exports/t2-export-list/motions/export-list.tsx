// 末尾で公開する名前を選ぶ
import type { MotionProps } from "../../../../../../../remotion/motions";
import { type ModuleSpec, ModuleView } from "./module-view";

const spec: ModuleSpec = {
  fontSize: 26,
  left: {
    file: "room-seats.ts",
    path: "./room-seats",
    role: "公開する側",
    lines: [
      "const morningSeats = 6;",
      "const eveningSeats = 10;",
      "const holdSeats = 2;",
      "",
      "export { morningSeats, eveningSeats };",
    ],
    width: 649,
  },
  right: {
    file: "booking-total.ts",
    path: "予約の合計のファイル",
    role: "使う側",
    lines: [
      'import { morningSeats, eveningSeats } from "./room-seats";',
      "",
      "console.log(morningSeats + eveningSeats);",
    ],
    width: 961,
  },
  steps: [
    { show: ["left"] },
    { lit: { left: [4] } },
    {
      lit: { left: [0, 1, 4] },
      marks: [
        { side: "left", line: 0, text: "morningSeats", color: "#2563EB" },
        { side: "left", line: 1, text: "eveningSeats", color: "#D97706" },
      ],
    },
    { lit: { left: [2] } },
    {
      show: ["right"],
      lit: { left: [4], right: [0] },
      marks: [
        { side: "right", line: 0, text: "morningSeats", color: "#2563EB" },
        { side: "right", line: 0, text: "eveningSeats", color: "#D97706" },
      ],
      links: [
        { from: 0, to: 0, color: "#2563EB", dy: -8 },
        { from: 1, to: 0, color: "#D97706", dy: 8 },
      ],
    },
    { lit: { right: [2] }, out: ["16"] },
  ],
};

export default function ExportList({ beats }: MotionProps) {
  return <ModuleView beats={beats} spec={spec} />;
}
