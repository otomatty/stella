// 文と動きの対応 (左にループのコード、右に照会の記録)
// 0 「このループは、stop_reason が tool_use の間、回り続けます。」1 行目に紫の下線。右に 1 回目の行 (tool_use)。
// 1 「ツールが失敗すると、is_error が true の結果を返します。」2 行目。1 回目の行に赤い is_error。
// 2 「その結果を渡すと、Claude は同じ品番で、もう一度呼びます。」4〜5 行目。2 回目の行 (tool_use と is_error) が出る。
// 3 「stop_reason はまた tool_use なので、ループは終わりません。」1 行目。3・4 回目の行が出る。
// 4 「止まる条件も、回数の上限も、コードにありません。」コード全体をピンクの枠で囲み、記録の下に「⋮」。
import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { AttemptRow, AY, Dots } from "./lib/attempts";
import { failing, PANE } from "./lib/code-lines";
import { colors, Frame } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Loop({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.4, 3.8, 3.6, 3.6]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={failing}
        {...PANE}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [3, 4] },
          { at: beats[3].start, lines: [0] },
          { at: beats[4].start, lines: [0, 1, 2, 3, 4, 5] },
        ]}
        underlines={[{ line: 0, text: "stop_reason", color: colors.b, from: beats[0].start }]}
      />
      <AttemptRow
        n={1}
        y={AY[0]}
        amount={progress(at(0), 0.4, 0.4)}
        err={progress(at(1), 0.3, 0.3)}
      />
      <AttemptRow
        n={2}
        y={AY[1]}
        amount={progress(at(2), 0.4, 0.4)}
        err={progress(at(2), 1.0, 0.3)}
      />
      <AttemptRow
        n={3}
        y={AY[2]}
        amount={progress(at(3), 0.4, 0.4)}
        err={progress(at(3), 0.8, 0.3)}
      />
      <AttemptRow
        n={4}
        y={AY[3]}
        amount={progress(at(3), 1.2, 0.4)}
        err={progress(at(3), 1.6, 0.3)}
      />
      <Dots x={1270} y={850} amount={progress(at(4), 0.5, 0.4)} />
      <Frame x={12} y={318} width={1000} height={314} amount={progress(at(4), 0.2, 0.3)} />
    </Stage>
  );
}
