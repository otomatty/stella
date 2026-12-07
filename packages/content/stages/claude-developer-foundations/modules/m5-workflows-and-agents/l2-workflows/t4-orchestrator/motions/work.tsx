// 文と動きの対応 (左にコード、右に図)。用語「作業役」の文は共通処理が重ねて出すので、beats には入らない。
// 0 「次に、分けた仕事を、work に 1 つずつ渡します。」3 行目、work に青の下線。
// 1 「work は、それぞれの仕事を、別々の呼び出しで直します。」青の「work」の札が 3 枚、矢印で出る。
// (用語「作業役」の文)
// 2 「3 つは、Promise.all で同時に進みます。」2 行目。
// 3 「最後に、synthesize が、結果を 1 つにまとめます。」5 行目。紫の「synthesize」の札と矢印。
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
  X3,
} from "./lib/layout";

export default function Work({ beats }: MotionProps) {
  return (
    <Diagram
      beats={beats}
      seconds={[2.8, 3.0, 2.6, 3.0]}
      code={{
        lines: code.orch,
        lit: [[2], [2], [1], [4]],
        underlines: [
          { line: 2, text: "work", color: C.blue, b: 0 },
          { line: 4, text: "synthesize", color: C.violet, b: 3 },
        ],
        y: 400,
      }}
      nodes={[
        req(0, "受付期間を 30 日に"),
        orch(0),
        ...subs(0, ["画面の文言", "返品の判定", "テスト"], X3),
        ...workers(1, X3),
        synth(3),
      ]}
      arrows={[
        reqToOrch(0),
        ...orchToSubs(0, X3),
        ...subsToWorkers(1, X3),
        ...workersToSynth(3, X3),
      ]}
      focus={[undefined, undefined, undefined, "synth"]}
    />
  );
}
