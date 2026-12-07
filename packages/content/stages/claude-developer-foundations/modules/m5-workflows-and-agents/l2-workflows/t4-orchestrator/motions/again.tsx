// 文と動きの対応 (左にコード、右に図。コードは同じ)
// 0 「別の依頼を、同じコードに通してみます。」1 行目。別の依頼の札と orchestrate の札。
// 1 「今度は、直す所が 2 つに分かれます。」橙の札が 2 枚、青の「work」が 2 枚、紫の「synthesize」。
// 2 「コードは同じでも、分け方は依頼ごとに変わります。」「orchestrate」の札をピンクの枠で囲む。
// 3 「分け方を前もって決めておく並列化とは、ここが違います。」1 行目。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { code } from "./lib/code-lines";
import { C, Diagram } from "./lib/diagram";
import {
  orch,
  orchToSubs,
  req,
  reqToOrch,
  subs,
  subsToWorkers,
  synth,
  workers,
  workersToSynth,
  X2,
} from "./lib/layout";

export default function Again({ beats }: MotionProps) {
  return (
    <Diagram
      beats={beats}
      seconds={[2.4, 2.6, 3.0, 3.2]}
      code={{
        lines: code.orch,
        lit: [[0], [0, 1, 2, 3, 4], [0], [0]],
        underlines: [{ line: 0, text: "orchestrate", color: C.violet, b: 0 }],
        y: 400,
      }}
      nodes={[
        req(0, "受付時間を変える"),
        orch(0),
        ...subs(1, ["画面の文言", "通知の文面"], X2),
        ...workers(1, X2),
        synth(1),
      ]}
      arrows={[
        reqToOrch(0),
        ...orchToSubs(1, X2),
        ...subsToWorkers(1, X2),
        ...workersToSynth(1, X2),
      ]}
      focus={[undefined, undefined, "orch", undefined]}
    />
  );
}
