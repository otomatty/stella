// 文と動きの対応 (左にコード、右に値ごとの動き。コードの 1・3・5 行目が値の 3 つ、右の行と高さをそろえる)
// (用語「tool_choice」の文は共通処理が重ねる。以降は beats の添字)
// 0 「既定は auto で、使うかどうかは Claude が決めます。」1 行目を明るくし、右に「Claude が決める」。
// 1 「none にすると、ツールは使われません。」3 行目、右に灰色の「ツールを使わない」。
// 2 「any にすると、ツールのどれかが必ず使われます。」5 行目、右に紫の「ツールを必ず使う」。
// 3 「ただし、Opus 5.5 では、any と tool は 400 エラーです。」5 行目の右に赤の ✕ と、下にモデル名と「400 エラー」。
// 4 「auto と none は、どのモデルでも使えます。」1・3 行目の右に緑の○。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, Mark, Stage, colors, progress, useBeats, useTime } from "./lib/kit";

const code = [
  'tool_choice: { type: "auto" },',
  "",
  'tool_choice: { type: "none" },',
  "",
  'tool_choice: { type: "any" },',
];
const ROW = [355, 463, 571];

export default function Values({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 2.6, 3.4, 4.4, 3.0]);
  const time = useTime();
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={300}
        width={800}
        fontSize={36}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [4] },
          { at: beats[3].start, lines: [4] },
          { at: beats[4].start, lines: [0, 2] },
        ]}
        underlines={[
          { line: 0, text: "auto", color: colors.assistant, from: beats[0].start },
          { line: 2, text: "none", color: colors.assistant, from: beats[1].start },
          { line: 4, text: "any", color: colors.assistant, from: beats[2].start },
        ]}
      />
      <Arrow
        from={{ x: 850, y: ROW[0] }}
        to={{ x: 990, y: ROW[0] }}
        color={colors.assistant}
        draw={progress(at(0), 0.3, 0.4)}
      />
      <Chip
        x={1320}
        y={ROW[0]}
        text="Claude が決める"
        color={colors.assistant}
        font={32}
        amount={progress(at(0), 0.4, 0.4)}
      />
      <Arrow
        from={{ x: 850, y: ROW[1] }}
        to={{ x: 990, y: ROW[1] }}
        color={colors.muted}
        draw={progress(at(1), 0.3, 0.4)}
      />
      <Chip
        x={1320}
        y={ROW[1]}
        text="ツールを使わない"
        color={colors.muted}
        font={32}
        amount={progress(at(1), 0.4, 0.4)}
      />
      <Arrow
        from={{ x: 850, y: ROW[2] }}
        to={{ x: 990, y: ROW[2] }}
        color={colors.assistant}
        draw={progress(at(2), 0.3, 0.4)}
      />
      <Chip
        x={1320}
        y={ROW[2]}
        text="ツールを必ず使う"
        color={colors.assistant}
        solid
        font={32}
        amount={progress(at(2), 0.4, 0.4)}
      />
      <Mark x={1640} y={ROW[2]} kind="ng" amount={progress(at(3), 0.3, 0.3)} />
      <Chip
        x={1180}
        y={790}
        text="Opus 5.5・Sonnet 5.5 など"
        color={colors.ink}
        font={32}
        amount={progress(at(3), 0, 0.4)}
      />
      <Chip
        x={1640}
        y={790}
        text="400 エラー"
        color={colors.error}
        solid
        font={32}
        amount={progress(at(3), 0.8, 0.4)}
      />
      <Mark x={1640} y={ROW[0]} kind="ok" amount={progress(at(4), 0.2, 0.3)} />
      <Mark x={1640} y={ROW[1]} kind="ok" amount={progress(at(4), 0.4, 0.3)} />
    </Stage>
  );
}
