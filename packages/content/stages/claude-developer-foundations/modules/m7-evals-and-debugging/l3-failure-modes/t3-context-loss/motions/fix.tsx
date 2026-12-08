// 文と動きの対応 (左にコードを書き換える枠、右に次のリクエストの枠)
// 0 「直すには、圧縮結果のブロックを、履歴に入れます。」3 行目に assistant の行を書き足す。右の枠に紫の行が先頭に入る。
// 1 「ブロックは、返ってきた形のまま入れます。」summary.content に紫の下線。
// 2 「位置は、次の質問より前、履歴の先頭です。」紫の行を囲む。
// 3 「これで、Claude に、要約が届きます。」Claude の札に緑の丸。
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Box,
  CodePane,
  colors,
  progress,
  Record,
  Ring,
  Stage,
  useBeats,
  useSeconds,
} from "./lib/kit";
import { FIX, LINES, PANE } from "./lib/code";

export default function Fix({ beats }: MotionProps) {
  const at = useBeats(beats);
  const time = useSeconds();
  return (
    <Stage>
      <CodePane
        lines={LINES}
        {...PANE}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [1, 2, 3] },
          { at: beats[3].start, lines: [1, 2, 3, 4] },
        ]}
        underlines={[
          {
            line: 2,
            text: "summary.content",
            color: colors.violet,
            from: beats[1].start,
            to: beats[2].start,
          },
        ]}
        swaps={[{ line: 2, to: FIX, at: beats[0].start }]}
      />
      <Record
        x={1190}
        y={300}
        w={660}
        title="次のリクエスト"
        font={34}
        rows={[
          {
            text: "assistant: 圧縮結果",
            color: colors.violet,
            amount: progress(at(0), 0.2, 0.4),
            focus: progress(at(2), 0.2, 0.3) * (1 - progress(at(3), 0, 0.3)),
          },
          { text: "user: 質問", color: colors.blue },
        ]}
      />
      <Box
        x={1190}
        y={640}
        w={660}
        h={110}
        lines={["Claude: 要約が届く"]}
        font={36}
        amount={progress(at(3), 0, 0.4)}
      />
      <Ring x={1790} y={695} amount={progress(at(3), 0.4, 0.3)} r={26} />
    </Stage>
  );
}
