// 文と動きの対応 (左にコード、右に時間の棒)
// 0 「答えを作るのに 4 秒、確認に 3 秒かかります。」1〜2 行目。青の棒 (4 秒) と紫の棒 (3 秒) が出る。
// 1 「順に呼ぶと、全部で何秒かかるでしょうか。」ピンクの「?」。考える時間のあと次へ。
// 2 「確認は、答えの作成が終わるのを待つので、7 秒です。」2 行目の await に紫の下線。紫の棒が青の棒の終わりへ動き、「全体で 7 秒」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Bars, Total } from "./lib/bars";
import { code } from "./lib/code-lines";
import { C, Diagram } from "./lib/diagram";
import { progress } from "./lib/shared";

export default function Guess({ beats }: MotionProps) {
  return (
    <Diagram
      beats={beats}
      seconds={[2.6, 2.6, 3.0]}
      code={{
        lines: code.seq,
        lit: [[0, 1], [0, 1], [1]],
        underlines: [
          { line: 0, text: "answer", color: C.blue, b: 0 },
          { line: 1, text: "screen", color: C.violet, b: 0 },
          { line: 1, text: "await", color: C.accent, b: 2 },
        ],
        y: 450,
      }}
      front={({ at }) => (
        <>
          <Bars show={progress(at(0), 0, 0.5)} slide={progress(at(2), 0.1, 0.8)} />
          <text
            x={1780}
            y={600}
            textAnchor="middle"
            fontSize={190}
            fontWeight={700}
            fill={C.accent}
            opacity={progress(at(1), 0, 0.4) * (1 - progress(at(2), 0, 0.3))}
          >
            ?
          </text>
          <Total seconds={7} amount={progress(at(2), 0.9, 0.4)} />
        </>
      )}
    />
  );
}
