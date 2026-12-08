// 文と動きの対応 (左にコード、右に図)。用語「オーケストレーター」の文は共通処理が重ねて出すので、beats には入らない。
// 0 「まず、orchestrate が、依頼を読みます。」1 行目、orchestrate に紫の下線。「依頼」と紫の「orchestrate」の札。
// 1 「Claude が、依頼に合わせて、直す所を分けます。」橙の「直す所」の札が 3 枚、矢印で出る。
// 2 「分けた結果が、plan の subtasks に入ります。」3 行目、subtasks に橙の下線。
// (用語「オーケストレーター」の文)
import type { MotionProps } from "../../../../../../../remotion/motions";
import { code } from "./lib/code-lines";
import { C, Diagram } from "./lib/diagram";
import { orch, orchToSubs, req, reqToOrch, subs, X3 } from "./lib/layout";

export default function Plan({ beats }: MotionProps) {
  return (
    <Diagram
      beats={beats}
      seconds={[2.6, 2.8, 3.0]}
      code={{
        lines: code.orch,
        lit: [[0], [0], [2]],
        underlines: [
          { line: 0, text: "orchestrate", color: C.violet, b: 0 },
          { line: 2, text: "subtasks", color: C.amber, b: 2 },
        ],
        y: 400,
      }}
      nodes={[
        req(0, "受付期間を 30 日に"),
        orch(0),
        ...subs(1, ["画面の文言", "返品の判定", "テスト"], X3),
      ]}
      arrows={[reqToOrch(0), ...orchToSubs(1, X3)]}
      focus={[undefined, "orch", undefined]}
    />
  );
}
