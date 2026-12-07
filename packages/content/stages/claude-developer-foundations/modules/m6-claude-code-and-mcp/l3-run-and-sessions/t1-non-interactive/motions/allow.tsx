// 文と動きの対応 (左にコード、右に許可の札)
// 0 「承認する人の代わりに、使ってよい操作を先に決めます。」3 行目を明るくし、許可のオプションに青い下線。
// 1 「許可するのは、テストの実行と、読み取りだけです。」青い下線 2 つ。右に Bash(npm test)・Read の札と ○。
// 2 「確認が必要なほかの操作は、拒否します。」2 行目を明るくし dontAsk に紫の下線。右に「ほかの操作」と ✕。
// 3 「これで、テストが動き、結果を要約できます。」1 行目を明るくし、Bash(npm test) から「テストの要約」へ矢印。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, Cross, Ring, colors } from "./lib/parts";
import { progress, Stage, useBeats, useTime } from "./lib/shared";

export const lines = [
  'claude -p "テストを実行して要約してください" \\',
  "  --permission-mode dontAsk \\",
  '  --allowedTools "Bash(npm test)" "Read"',
];

export default function Allow({ beats }: MotionProps) {
  const at = useBeats(beats);
  const time = useTime();
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={24}
        y={300}
        width={976}
        fontSize={36}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2] },
          { at: beats[2].start, lines: [1] },
          { at: beats[3].start, lines: [0] },
        ]}
        underlines={[
          { line: 2, text: "--allowedTools", color: colors.blue, from: beats[0].start },
          { line: 2, text: "Bash(npm test)", color: colors.blue, from: beats[1].start },
          { line: 2, text: "Read", color: colors.blue, from: beats[1].start },
          { line: 1, text: "dontAsk", color: colors.violet, from: beats[2].start },
        ]}
      />
      <Chip
        left
        x={1130}
        y={330}
        text="Bash(npm test)"
        mono
        color={colors.blue}
        font={36}
        amount={progress(at(1), 0, 0.4)}
      />
      <Ring x={1080} y={330} amount={progress(at(1), 0.2, 0.3)} />
      <Chip
        left
        x={1130}
        y={480}
        text="Read"
        mono
        color={colors.blue}
        font={36}
        amount={progress(at(1), 0.4, 0.4)}
      />
      <Ring x={1080} y={480} amount={progress(at(1), 0.6, 0.3)} />
      <Chip
        left
        x={1130}
        y={630}
        text="ほかの操作"
        color={colors.violet}
        font={36}
        amount={progress(at(2), 0, 0.4)}
      />
      <Cross x={1080} y={630} amount={progress(at(2), 0.3, 0.3)} />
      <Arrow
        from={{ x: 1500, y: 330 }}
        to={{ x: 1620, y: 330 }}
        color={colors.blue}
        draw={progress(at(3), 0, 0.5)}
      />
      <Chip
        left
        x={1640}
        y={330}
        text="テストの要約"
        color={colors.blue}
        solid
        font={32}
        amount={progress(at(3), 0.4, 0.4)}
      />
    </Stage>
  );
}
