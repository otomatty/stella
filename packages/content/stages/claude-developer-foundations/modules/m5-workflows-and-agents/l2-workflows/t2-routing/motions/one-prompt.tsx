// 文と動きの対応 (左にコード、右に図)
// 0 「いまは、どの問い合わせにも、1 つの system で答えています。」4 行目、system に紫の下線。左に 3 種類の札、矢印で右の「system」の札へ。
// 1 「技術の答えを良くしようと、system を直しました。」技術の札をピンクの枠で囲む。
// 2 「すると、返金の答えが崩れてしまいました。」返金の札に赤い ✕、返金の札をピンクの枠で囲む。
// 3 「ある種類に合わせて直すと、ほかの種類が悪くなります。」「system」の札をピンクの枠で囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { code } from "./lib/code-lines";
import { C, Diagram } from "./lib/diagram";

export default function OnePrompt({ beats }: MotionProps) {
  return (
    <Diagram
      beats={beats}
      seconds={[2.8, 2.6, 2.6, 3.0]}
      code={{
        lines: code.one,
        lit: [[3], [3], [3], [3]],
        underlines: [{ line: 3, text: "system", color: C.violet, b: 0 }],
      }}
      nodes={[
        {
          id: "k1",
          x: 1190,
          y: 280,
          w: 200,
          h: 80,
          text: ["返金"],
          color: C.blue,
          solid: true,
          b: 0,
        },
        {
          id: "k2",
          x: 1190,
          y: 520,
          w: 200,
          h: 80,
          text: ["技術"],
          color: C.violet,
          solid: true,
          b: 0,
        },
        {
          id: "k3",
          x: 1190,
          y: 760,
          w: 200,
          h: 80,
          text: ["一般"],
          color: C.amber,
          solid: true,
          b: 0,
        },
        {
          id: "sys",
          x: 1680,
          y: 520,
          w: 300,
          h: 140,
          text: ["system", "1 つだけ"],
          color: C.violet,
          b: 0,
        },
      ]}
      arrows={[
        { from: [1300, 300], to: [1520, 480], color: C.ink, b: 0 },
        { from: [1300, 520], to: [1520, 520], color: C.ink, b: 0 },
        { from: [1300, 740], to: [1520, 560], color: C.ink, b: 0 },
      ]}
      marks={[{ x: 1190, y: 370, kind: "cross", b: 2 }]}
      focus={[undefined, "k2", "k1", "sys"]}
    />
  );
}
