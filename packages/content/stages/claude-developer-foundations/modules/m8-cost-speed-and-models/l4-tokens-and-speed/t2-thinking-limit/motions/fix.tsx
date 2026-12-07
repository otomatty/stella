// 文と動きの対応 (左に同じリクエストのコード、右に出力のトークンの枠)
// 0 「直すのは、max_tokens です。」3 行目を 16000 に書き換える。枠が右へ広がり、紫の帯が最後まで入る。
// 1 「effort は、考える量の目安です。」5 行目を明るくし、青い帯に「目安」の札。
// 2 「出力の厳密な上限は、max_tokens で決めます。」3 行目を明るくし、枠をピンクで囲んで「上限」の札。
// 3 「effort を上げるときは、max_tokens も大きくします。」3・5 行目を明るくする。
// 4 「これで、答えまで届くようになりました。」紫の帯を示す札「答えまで入った」。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, progress, Stage, useBeats, useSeconds } from "./lib/kit";
import { Tray, TRAY } from "./lib/tray";

const LINES = [
  "response = client.messages.create(",
  '    model="claude-opus-5-5",',
  "    max_tokens=4096,",
  "    messages=messages,",
  '    output_config={"effort": "high"},',
  ")",
];

export default function Fix({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const widen = progress(at(0), 0.3, 0.8);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={300}
        width={976}
        fontSize={36}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2] },
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [2, 4] },
        ]}
        underlines={[
          {
            line: 4,
            text: "effort",
            color: colors.think,
            from: beats[1].start,
            to: beats[2].start,
          },
        ]}
        swaps={[{ line: 2, to: "    max_tokens=16000,", at: beats[0].start }]}
      />
      <Tray
        limit={500 + 260 * widen}
        think={320}
        text={250}
        cut={1 - widen}
        focusLimit={progress(at(2), 0.3, 0.3) * (1 - progress(at(3), 0, 0.3))}
      />
      <Chip
        x={TRAY.x + 130}
        y={TRAY.y + TRAY.h + 110}
        lines={["考える量の目安"]}
        fill="white"
        color={colors.think}
        stroke={colors.think}
        font={30}
        amount={progress(at(1), 0.2, 0.4)}
        opacity={1 - progress(at(2), 0, 0.3)}
      />
      <Chip
        x={TRAY.x + 430}
        y={TRAY.y + TRAY.h + 110}
        lines={["厳密な上限"]}
        fill="white"
        color={colors.ink}
        stroke={colors.ink}
        font={30}
        amount={progress(at(2), 0.4, 0.4)}
      />
      <Chip
        x={TRAY.x + 445}
        y={TRAY.y - 130}
        lines={["答えまで入った"]}
        fill="white"
        color={colors.answer}
        stroke={colors.answer}
        font={30}
        amount={progress(at(4), 0.1, 0.4)}
      />
    </Stage>
  );
}
