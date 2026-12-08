// 文と動きの対応 (左にコード、右に図)
// 0 「ask は、Claude を 1 回呼ぶ関数です。」1・5 行目を明るくする。
// 1 「最初の呼び出しは、返信の構成だけを作ります。」1 行目、outline に青の下線。右上に青の「outline」の札。
// 2 「その結果の outline を、次の呼び出しに渡します。」5 行目、outline に青の下線。札から下へ矢印。
// 3 「次の呼び出しは、その構成から本文を書きます。」5 行目、draft に紫の下線。下に紫の「draft」の札。
// 4 「構成が手元に残るので、途中の結果を確かめられます。」1 行目。青の札をピンクの枠で囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { code } from "./lib/code-lines";
import { C, Diagram } from "./lib/diagram";

export default function Chain({ beats }: MotionProps) {
  return (
    <Diagram
      beats={beats}
      seconds={[2.2, 2.4, 2.4, 2.4, 2.8]}
      code={{
        lines: code.chain,
        lit: [[0, 4], [0], [4], [4], [0]],
        underlines: [
          { line: 0, text: "outline", color: C.blue, b: 1 },
          { line: 4, text: "outline", color: C.blue, b: 2 },
          { line: 4, text: "draft", color: C.violet, b: 3 },
        ],
      }}
      nodes={[
        {
          id: "outline",
          x: 1380,
          y: 300,
          w: 420,
          h: 110,
          text: ["outline", "返信の構成"],
          color: C.blue,
          mono: false,
          b: 1,
        },
        {
          id: "draft",
          x: 1380,
          y: 760,
          w: 420,
          h: 110,
          text: ["draft", "返信の本文"],
          color: C.violet,
          b: 3,
        },
      ]}
      arrows={[{ from: [1380, 360], to: [1380, 700], color: C.ink, b: 2 }]}
      focus={[undefined, undefined, undefined, undefined, "outline"]}
    />
  );
}
