// 文と動きの対応 (左にコード、右に図)。用語「生成役」「評価役」の文は共通処理が重ねて出すので、beats には入らない。
// 0 「まず、generate が、返信の下書き draft を作ります。」1 行目、draft に紫の下線。紫の「draft」の札。
// (用語「生成役」の文)
// 1 「次に、evaluate が、基準の CRITERIA に照らして指摘します。」3 行目、evaluate に橙の下線。橙の「evaluate」の札と矢印。
// (用語「評価役」の文)
// 2 「基準を満たせば、review の ok が true になり、ここで終わります。」4 行目。「送る」の札と緑の○。
// 3 「満たさなければ、revise が、notes をもとに draft を直します。」5 行目。紫の「revise」の札と矢印。
// 4 「直した draft は、また evaluate に渡ります。」2〜5 行目。draft の札をピンクの枠で囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { code } from "./lib/code-lines";
import { C, Diagram } from "./lib/diagram";

export default function Loop({ beats }: MotionProps) {
  return (
    <Diagram
      beats={beats}
      seconds={[2.6, 3.0, 3.2, 3.2, 2.8]}
      code={{
        lines: code.loop,
        lit: [[0], [2], [3], [4], [1, 2, 3, 4, 5]],
        underlines: [
          { line: 0, text: "draft", color: C.violet, b: 0 },
          { line: 2, text: "evaluate", color: C.amber, b: 1 },
        ],
        y: 360,
      }}
      nodes={[
        {
          id: "draft",
          x: 1330,
          y: 220,
          w: 340,
          h: 100,
          text: ["draft", "返信の下書き"],
          color: C.violet,
          b: 0,
        },
        {
          id: "eval",
          x: 1330,
          y: 520,
          w: 320,
          h: 90,
          text: ["evaluate"],
          color: C.amber,
          solid: true,
          b: 1,
        },
        {
          id: "send",
          x: 1330,
          y: 810,
          w: 260,
          h: 90,
          text: ["送る"],
          color: C.green,
          solid: true,
          b: 2,
        },
        {
          id: "revise",
          x: 1700,
          y: 520,
          w: 240,
          h: 90,
          text: ["revise"],
          color: C.violet,
          solid: true,
          b: 3,
        },
      ]}
      arrows={[
        { from: [1330, 275], to: [1330, 470], color: C.ink, b: 1 },
        { from: [1330, 570], to: [1330, 760], color: C.ink, b: 2 },
        { from: [1495, 520], to: [1575, 520], color: C.ink, b: 3 },
        { from: [1680, 470], to: [1500, 275], color: C.ink, b: 3 },
      ]}
      marks={[{ x: 1330, y: 665, kind: "check", b: 2 }]}
      focus={[undefined, undefined, undefined, undefined, "draft"]}
    />
  );
}
