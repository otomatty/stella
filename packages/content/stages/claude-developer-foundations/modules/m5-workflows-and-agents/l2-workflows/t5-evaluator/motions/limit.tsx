// 文と動きの対応 (左にコード、右に図。コードは loop の場面と同じ)
// 0 「評価と書き直しは、何度でも繰り返せてしまいます。」2〜6 行目。「1 回目」「2 回目」「3 回目」「…」の札が並ぶ。
// 1 「そこで、for で、繰り返しを 3 回までにします。」2 行目、i < 3 に赤の下線。「…」の札が消え、3 回目までの札が残る。
// 2 「3 回直しても届かなければ、そこで止めます。」赤い「止める」の札と矢印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { code } from "./lib/code-lines";
import { C, Diagram } from "./lib/diagram";

export default function Limit({ beats }: MotionProps) {
  return (
    <Diagram
      beats={beats}
      seconds={[2.6, 3.0, 2.6]}
      code={{
        lines: code.loop,
        lit: [[1, 2, 3, 4, 5], [1], [1, 5]],
        underlines: [{ line: 1, text: "i < 3", color: C.red, b: 1 }],
        y: 360,
      }}
      nodes={[
        { id: "n1", x: 1190, y: 520, w: 160, h: 90, text: ["1 回目"], color: C.violet, b: 0 },
        { id: "n2", x: 1400, y: 520, w: 160, h: 90, text: ["2 回目"], color: C.violet, b: 0 },
        { id: "n3", x: 1610, y: 520, w: 160, h: 90, text: ["3 回目"], color: C.violet, b: 0 },
        {
          id: "n4",
          x: 1790,
          y: 520,
          w: 100,
          h: 90,
          text: ["…"],
          color: C.gray,
          dashed: true,
          b: 0,
          end: 1,
        },
        {
          id: "stop",
          x: 1610,
          y: 770,
          w: 200,
          h: 90,
          text: ["止める"],
          color: C.red,
          solid: true,
          b: 2,
        },
      ]}
      arrows={[
        { from: [1275, 520], to: [1315, 520], color: C.ink, b: 0 },
        { from: [1485, 520], to: [1525, 520], color: C.ink, b: 0 },
        { from: [1610, 575], to: [1610, 715], color: C.red, b: 2 },
      ]}
      focus={[undefined, undefined, "stop"]}
    />
  );
}
