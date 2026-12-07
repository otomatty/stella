// 文と動きの対応 (左にコード、右に図)
// 0 「試しに、Claude を 3 つ組み合わせた作りにしました。」3 行すべてを明るくする。
// 1 「最初の Claude が、質問を整理します。」1 行目を明るくし planAgent に紫の下線。右に「質問を整理する」の札。
// 2 「次の Claude が、規約を探します。」2 行目を明るくし searchAgent に紫の下線。「規約を探す」の札と矢印。
// 3 「最後の Claude が、返信を書きます。」3 行目を明るくし writeAgent に紫の下線。「返信を書く」の札と矢印。
// 4 「呼び出しが 3 回になり、待ち時間と費用が増えます。」3 行すべてを明るくし、ピンクの「待ち時間と費用が増える」の札。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card } from "./lib/figure";
import { Arrow, Chip, colors } from "./lib/parts";
import { pulseOf } from "./lib/pulse";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "const plan = await planAgent(question);",
  "const found = await searchAgent(plan);",
  "const reply = await writeAgent(found);",
];
const X = 1460;

export default function Big({ beats }: MotionProps) {
  const at = useBeats(beats, [3.8, 3.0, 2.8, 3.0, 4.2]);
  const time = useSeconds();
  return (
    <Stage>
      <CodePane
        lines={code}
        fontSize={32}
        x={24}
        y={400}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2] },
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [1] },
          { at: beats[3].start, lines: [2] },
          { at: beats[4].start, lines: [0, 1, 2] },
        ]}
        underlines={[
          { line: 0, text: "planAgent", color: colors.claude, from: beats[1].start },
          { line: 1, text: "searchAgent", color: colors.claude, from: beats[2].start },
          { line: 2, text: "writeAgent", color: colors.claude, from: beats[3].start },
        ]}
      />
      <Card
        x={X}
        y={260}
        w={520}
        h={120}
        title="質問を整理する"
        sub="Claude"
        color={colors.claude}
        size={36}
        amount={progress(at(1), 0, 0.4)}
        frame={pulseOf(at, 1)}
      />
      <Card
        x={X}
        y={490}
        w={520}
        h={120}
        title="規約を探す"
        sub="Claude"
        color={colors.claude}
        size={36}
        amount={progress(at(2), 0, 0.4)}
        frame={pulseOf(at, 2)}
      />
      <Card
        x={X}
        y={720}
        w={520}
        h={120}
        title="返信を書く"
        sub="Claude"
        color={colors.claude}
        size={36}
        amount={progress(at(3), 0, 0.4)}
        frame={pulseOf(at, 3)}
      />
      <Arrow
        from={{ x: X, y: 330 }}
        to={{ x: X, y: 420 }}
        color={colors.claude}
        draw={progress(at(2), 0, 0.4)}
      />
      <Arrow
        from={{ x: X, y: 560 }}
        to={{ x: X, y: 650 }}
        color={colors.claude}
        draw={progress(at(3), 0, 0.4)}
      />
      <Chip
        x={X}
        y={905}
        text="待ち時間と費用が増える"
        color={colors.accent}
        solid
        amount={progress(at(4), 0.2, 0.4)}
      />
    </Stage>
  );
}
