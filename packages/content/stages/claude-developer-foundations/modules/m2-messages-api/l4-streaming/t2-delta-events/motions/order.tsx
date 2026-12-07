// 文と動きの対応 (左にイベントの並び、右に画面)
// 0 「ストリームは、message_start で始まります。」1 行目を明るくし、「受信中」の札が出る。
// 1 「本文のブロックは、content_block_start で始まります。」2 行目を明るくし、画面が出る。
// 2 「本文の続きは、content_block_delta で何度も届きます。」3・4 行目を明るくし、画面に文字が順に出る。
// 3 「content_block_stop で、そのブロックが閉じます。」5 行目を明るくし、画面に「閉じた」の札。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, progress, Screen, Stage, typed, useBeats, useTime } from "./lib/kit";
import { ORDER_LINES } from "./lib/data";

export default function Order({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 3.6, 5.2, 3.6]);
  const time = useTime();
  return (
    <Stage>
      <CodePane
        lines={ORDER_LINES}
        x={24}
        y={250}
        width={760}
        fontSize={34}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [2, 3] },
          { at: beats[3].start, lines: [4] },
        ]}
      />
      <Chip
        x={1380}
        y={220}
        text="受信中"
        color={colors.user}
        solid
        font={34}
        amount={progress(at(0), 0.4, 0.4)}
      />
      <Screen
        x={920}
        y={320}
        w={900}
        h={340}
        amount={progress(at(1), 0.4, 0.4)}
        lines={typed(28 * progress(at(2), 0.5, 3.6))}
        note="閉じた"
        noteColor={colors.ink}
        noteAmount={progress(at(3), 0.3, 0.4)}
        frame={progress(at(3), 0.3, 0.3)}
      />
    </Stage>
  );
}
