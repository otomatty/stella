// 文と動きの対応 (左に記録のコード、右にトレースの図)。コードは同じ枠の中で書き換える。
// 0 「直すには、toolu_02 の結果を、同じ user の発言に足します。」5〜6 行目を書き換え、紫の点線の空きが、紫の札で埋まる。
// 1 「どの結果も、tool_use_id で呼び出しと結びます。」5〜6 行目。toolu_01 と toolu_02 に下線。3 行目の 2 枚の札をピンクの枠で囲む。
// 2 「説明のテキストを添えるなら、結果のあとに置きます。」3 行目の右に「テキスト」の札が出て、ピンクの枠で囲む。
// 3 「これで、全部の結果が揃った発言を送れます。」4〜6 行目。4 行目 (API) の 400 が、緑の「次の応答へ」に変わる。
import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { PANE, request, toolResult1Comma, toolResult2 } from "./lib/code-lines";
import { colors } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";
import { TraceFigure } from "./lib/trace";

export default function Fix({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 3.0, 3.2, 2.8]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={request}
        {...PANE}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3, 4, 5] },
          { at: beats[1].start, lines: [4, 5] },
          { at: beats[2].start, lines: [3, 4, 5] },
          { at: beats[3].start, lines: [3, 4, 5] },
        ]}
        swaps={[
          { line: 4, to: toolResult1Comma, at: beats[0].start + 0.3 },
          { line: 5, to: toolResult2, at: beats[0].start + 0.3 },
        ]}
        underlines={[
          { line: 4, text: "toolu_01", color: colors.a, from: beats[1].start },
          { line: 5, text: "toolu_02", color: colors.b, from: beats[1].start },
        ]}
      />
      <TraceFigure
        row2={1}
        ticks={1}
        row3={1}
        tagA3={1}
        slot={1}
        filled={progress(at(0), 0.6, 0.4)}
        pairFrame={progress(at(1), 0.3, 0.3) * (1 - progress(at(2), 0, 0.3))}
        text={progress(at(2), 0.3, 0.4)}
        textFrame={progress(at(2), 0.8, 0.3) * (1 - progress(at(3), 0, 0.3))}
        row4={1}
        fixed={progress(at(3), 0.3, 0.4)}
      />
    </Stage>
  );
}
