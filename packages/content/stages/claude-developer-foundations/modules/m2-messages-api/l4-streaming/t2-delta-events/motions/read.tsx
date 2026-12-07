// 文と動きの対応 (左にコード、右に図)
// 0 「まず、届いた一つの type が、content_block_delta かを調べます。」1 行目を明るくし、JSON の type 行を囲む。
// 1 「次に、delta の type が、text_delta かを調べます。」2 行目を明るくし、JSON の delta 内の type 行を囲む。
// 2 「本文の続きの文字は、delta の text に入っています。」3 行目を明るくし、JSON の text 行を囲む。
// 3 「その文字を、いまの本文の後ろに足します。」画面が出て、最初の文字が出る。
// 4 「これで、本文の文字だけが、順に画面へ足されます。」全行を明るくし、画面の文字が最後まで出る。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, progress, Screen, Stage, typed, useBeats, useTime } from "./lib/kit";
import { EVENT_JSON } from "./lib/data";

const CODE = [
  'if (event.type === "content_block_delta"',
  '    && event.delta.type === "text_delta") {',
  "  appendToScreen(event.delta.text);",
  "}",
];

export default function Read({ beats }: MotionProps) {
  const at = useBeats(beats, [4.6, 3.6, 4.0, 3.2, 4.6]);
  const time = useTime();
  const n = at(4) > 0 ? 3 + 25 * progress(at(4), 0.3, 3.4) : 3 * progress(at(3), 0.4, 0.5);
  return (
    <Stage>
      <CodePane
        lines={CODE}
        x={24}
        y={330}
        width={1000}
        fontSize={29}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [2] },
          { at: beats[4].start, lines: [0, 1, 2, 3] },
        ]}
        underlines={[
          { line: 0, text: "type", color: colors.assistant, from: beats[0].start },
          { line: 1, text: "text_delta", color: colors.user, from: beats[1].start },
          { line: 2, text: "delta.text", color: colors.accent, from: beats[2].start },
        ]}
      />
      <CodePane
        lines={EVENT_JSON}
        x={1080}
        y={120}
        width={780}
        fontSize={27}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [5] },
          { at: beats[4].start, lines: [1, 4, 5] },
        ]}
      />
      <Screen x={1080} y={640} w={780} h={260} amount={progress(at(3), 0, 0.4)} lines={typed(n)} />
    </Stage>
  );
}
