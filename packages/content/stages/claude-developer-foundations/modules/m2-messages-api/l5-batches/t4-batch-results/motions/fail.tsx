// 文と動きの対応 (左に取りに行くコード、右に create が返した記録)
// コードの枠は [24,380,976,~151]、右の枠は [1040,380,840,~239]
// 0 「送ってすぐ、結果を取りに行くコードです。」左の 3 行目を明るくする。
// 1 「返ってきた記録の processing_status を見ます。」右の記録が出て、2 行目に橙の下線。
// 2 「値は in_progress で、まだ処理の途中です。」右の 2 行目を明るくしたまま。
// 3 「results_url も、まだ null です。」右の 3 行目を明るくし、null に橙の下線。
// 4 「結果の置き場所が無いので、取りに行っても受け取れません。」左の 3 行目の右に赤の✕。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { FAIL } from "./lib/colors";
import { Cross } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const left = [
  "const batches = client.messages.batches;",
  "const batch = await batches.create({ requests });",
  "const results = await batches.results(batch.id);",
];
const right = ["{", '  "processing_status": "in_progress",', '  "results_url": null', "}"];

export default function Fail({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.0, 4.4, 3.4, 2.4, 4.4]);
  return (
    <Stage>
      <CodePane
        lines={left}
        x={24}
        y={400}
        width={976}
        fontSize={30}
        time={time}
        lit={[{ at: beats[0].start, lines: [2] }]}
      />
      <Cross x={962} y={400 + 28 + 45 * 2 + 22} amount={progress(at(4), 0.5, 0.3)} size={20} />
      <g opacity={progress(at(1), 0, 0.5)}>
        <CodePane
          lines={right}
          x={1040}
          y={400}
          width={840}
          fontSize={30}
          time={time}
          lit={[
            { at: beats[1].start, lines: [1] },
            { at: beats[3].start, lines: [2] },
          ]}
          underlines={[
            { line: 1, text: "in_progress", color: FAIL, from: beats[1].start },
            { line: 2, text: "null", color: FAIL, from: beats[3].start },
          ]}
        />
      </g>
    </Stage>
  );
}
