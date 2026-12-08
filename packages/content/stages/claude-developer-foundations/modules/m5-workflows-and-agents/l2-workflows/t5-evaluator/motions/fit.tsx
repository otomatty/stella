// 文と動きの対応 (図だけ。判断の目安で、コードには書かれない)
// 0 「この形が向くかは、2 つの目安で見ます。」2 枚のカードの枠 (点線) が出る。
// 1 「1 つめは、人が指摘すると、返信がはっきり良くなることです。」左のカードに「人が指摘すると、返信がはっきり良くなる」と緑の○。
// 2 「2 つめは、Claude も、同じような指摘を出せることです。」右のカードに「Claude も、同じような指摘を出せる」と緑の○。
// 3 「どちらかが欠けると、繰り返しても良くなりません。」右のカードが薄くなり、赤い ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { C, Diagram } from "./lib/diagram";

export default function Fit({ beats }: MotionProps) {
  return (
    <Diagram
      beats={beats}
      seconds={[2.2, 3.2, 3.2, 3.0]}
      nodes={[
        {
          id: "slot1",
          x: 520,
          y: 520,
          w: 760,
          h: 260,
          text: [],
          color: C.gray,
          dashed: true,
          b: 0,
          end: 1,
        },
        {
          id: "slot2",
          x: 1400,
          y: 520,
          w: 760,
          h: 260,
          text: [],
          color: C.gray,
          dashed: true,
          b: 0,
          end: 2,
        },
        {
          id: "c1",
          x: 520,
          y: 520,
          w: 760,
          h: 260,
          text: ["人が指摘すると、", "返信がはっきり良くなる"],
          color: C.violet,
          font: 38,
          b: 1,
          label: "1 つめ",
        },
        {
          id: "c2",
          x: 1400,
          y: 520,
          w: 760,
          h: 260,
          text: ["Claude も、", "同じような指摘を出せる"],
          color: C.amber,
          font: 38,
          b: 2,
          dim: 3,
          label: "2 つめ",
        },
      ]}
      marks={[
        { x: 520, y: 300, kind: "check", b: 1 },
        { x: 1400, y: 300, kind: "check", b: 2, end: 3 },
        { x: 1400, y: 300, kind: "cross", b: 3 },
      ]}
    />
  );
}
