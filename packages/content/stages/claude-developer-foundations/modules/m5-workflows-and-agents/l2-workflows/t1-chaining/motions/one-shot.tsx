// 文と動きの対応 (左にコード、右に図)
// 0 「まず、構成も本文も、1 回の呼び出しでまとめて頼みます。」1〜5 行目を明るくし、右に「1 回の呼び出し」の札。
// 1 「返ってくるのは、できあがった本文だけです。」札から下へ矢印、「本文」の札。
// 2 「その本文には、返品の期限が書かれていませんでした。」「本文」の札に赤い ✕。
// 3 「構成を作る途中の結果は、画面に出てきません。」点線の「構成」の札が呼び出しの中に出る。
// 4 「どこで崩れたのか、確かめようがありません。」点線の「構成」の札をピンクの枠で囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { C, Diagram } from "./lib/diagram";
import { code } from "./lib/code-lines";

export default function OneShot({ beats }: MotionProps) {
  return (
    <Diagram
      beats={beats}
      seconds={[2.6, 2.2, 2.6, 2.4, 2.4]}
      code={{
        lines: code.oneShot,
        lit: [[0, 1, 2, 3, 4], [0], [0], [0], [0]],
        underlines: [{ line: 3, text: "messages", color: C.violet, b: 0 }],
        y: 330,
      }}
      nodes={[
        {
          id: "call",
          x: 1500,
          y: 360,
          w: 460,
          h: 230,
          text: [],
          label: "1 回の呼び出し",
          color: C.violet,
          b: 0,
        },
        {
          id: "outline",
          x: 1500,
          y: 360,
          w: 330,
          h: 80,
          text: ["構成 ?"],
          color: C.blue,
          dashed: true,
          b: 3,
        },
        { id: "draft", x: 1500, y: 780, w: 300, h: 100, text: ["本文だけ"], color: C.violet, b: 1 },
      ]}
      arrows={[{ from: [1500, 490], to: [1500, 700], color: C.ink, b: 1 }]}
      marks={[{ x: 1720, y: 780, kind: "cross", b: 2 }]}
      focus={[undefined, undefined, "draft", undefined, "outline"]}
    />
  );
}
