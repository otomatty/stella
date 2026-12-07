// 文と動きの対応 (左にコード、右に図)
// 0 「必要な形式を、system に書きます。」2 行目を明るくし system に紫の下線。紫の札。
// 1 「対象のメモは、user の発言に入れます。」5 行目を明るくし、青の札 (メモ)。
// 2 「リクエストの中に、形式と資料がそろいました。」2・5 行目を明るくし、2 枚の札から応答へ矢印。
// 3 「担当者と期限の見出しが付いたメモが返ります。」応答の札に見出し付きのメモ。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { fixed, MEMO, PANE } from "./lib/code-lines";
import { Arrow, Card, colors } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Fix({ beats }: MotionProps) {
  const at = useBeats(beats);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={fixed}
        {...PANE}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [1, 4] },
          { at: beats[3].start, lines: [0, 1, 2, 3, 4, 5, 6] },
        ]}
        underlines={[{ line: 1, text: "system", color: colors.system, from: beats[0].start }]}
      />
      <Card
        x={1250}
        y={280}
        w={400}
        font={28}
        color={colors.system}
        label="形式の指定"
        lines={["見出しは", "担当者と期限にする"]}
        amount={progress(at(0), 0.1, 0.4)}
      />
      <Card
        x={1690}
        y={280}
        w={340}
        font={28}
        color={colors.user}
        label="対象のメモ"
        lines={["A-1024 再発送。", "田中、12/10 まで"]}
        amount={progress(at(1), 0.1, 0.4)}
      />
      <Arrow
        from={{ x: 1250, y: 365 }}
        to={{ x: 1400, y: 640 }}
        color={colors.system}
        draw={progress(at(2), 0.1, 0.5)}
        width={8}
      />
      <Arrow
        from={{ x: 1690, y: 365 }}
        to={{ x: 1560, y: 640 }}
        color={colors.user}
        draw={progress(at(2), 0.1, 0.5)}
        width={8}
      />
      <Card
        x={1480}
        y={800}
        w={440}
        font={30}
        color={colors.ink}
        label="返ってきた応答"
        lines={MEMO}
        amount={progress(at(3), 0, 0.5)}
      />
    </Stage>
  );
}
