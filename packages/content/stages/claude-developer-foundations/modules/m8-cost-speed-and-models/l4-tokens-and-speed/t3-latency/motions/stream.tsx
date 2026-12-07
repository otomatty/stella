// 文と動きの対応 (左にストリーミングのコード、右に 2 本の棒)
// 0 「最後に、ストリーミングを使います。」コードが出る。上の棒 (いまの待ち) が出る。
// 1 「出力が終わるのを待たず、届いた分から表示を始めます。」6〜7 行目を明るくする。下に、ストリーミングの棒 (青 260・紫 440、いまと同じ長さ) が出る。
// 2 「利用者は、最初のトークンから読み始められます。」下の棒の表示が始まる印が、棒の終わりから青の終わりへ動く。
// 3 「待っている感じが、小さくなります。」下の棒の印をピンクの枠で示す。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, progress, Stage, useBeats, useSeconds } from "./lib/kit";
import { Legend, ROW_X, Row } from "./lib/rows";

const LINES = [
  "with client.messages.stream(",
  "    max_tokens=1024,",
  "    messages=messages,",
  '    model="claude-haiku-5-5",',
  ") as stream:",
  "    for text in stream.text_stream:",
  '        print(text, end="", flush=True)',
];

export default function Stream({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const move = progress(at(2), 0.1, 0.7);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={280}
        width={976}
        fontSize={34}
        time={time}
        lit={[
          { at: beats[1].start, lines: [0, 5, 6] },
          { at: beats[2].start, lines: [5, 6] },
        ]}
        underlines={[
          {
            line: 0,
            text: "stream",
            color: colors.first,
            from: beats[1].start,
            to: beats[2].start,
          },
        ]}
      />
      <Legend amount={progress(at(0), 0, 0.4)} />
      <Row
        y={340}
        label="ストリーミングなし"
        first={260}
        end={700}
        amount={progress(at(0), 0.2, 0.5)}
        mark={700}
        markAmount={1}
      />
      <Row
        y={600}
        label="ストリーミングあり"
        first={260}
        end={700}
        amount={progress(at(1), 0.3, 0.5)}
        mark={700 - 440 * move}
        markAmount={progress(at(1), 0.3, 0.5)}
      />
      <Chip
        x={ROW_X + 260}
        y={760}
        lines={["ここから読める"]}
        fill="white"
        color={colors.ink}
        stroke={colors.accent}
        font={28}
        amount={progress(at(3), 0, 0.4)}
      />
    </Stage>
  );
}
