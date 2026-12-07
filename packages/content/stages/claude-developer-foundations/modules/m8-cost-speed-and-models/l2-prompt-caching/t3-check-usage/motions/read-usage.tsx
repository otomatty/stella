// 文と動きの対応 (左にコード 4 行、右に usage の記録。コードの行と記録の行が 1 対 1)
// 0 「コードでは、応答から usage を取り出します。」1 行目を明るくし、右に usage の枠が出る。
// (1 term「usage」は部品の beats に入らない)
// 1 「cache_read_input_tokens は、読み込んだ量です。」2 行目を明るくし read に青の下線。記録の 1 行目 (青) が 100,000 で出る。
// 2 「cache_creation_input_tokens は、書き込んだ量です。」3 行目と write に紫の下線。記録の 2 行目 (紫) が 0。
// 3 「input_tokens は、区切りより後ろの量です。」4 行目と after に灰色の下線。記録の 3 行目 (灰色) が 50。
// 4 「入力の合計は、この 3 つを足した量です。」4 行すべてを明るくし、下に合計 100,050 の札。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Tile } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";
import { useSeconds } from "./lib/time";
import { rowCenter, UsageCard } from "./lib/usage";

const LINES = [
  "const { usage } = response;",
  "const read = usage.cache_read_input_tokens;",
  "const write = usage.cache_creation_input_tokens;",
  "const after = usage.input_tokens;",
];
const CARD = { x: 1090, y: 220, w: 790 };

export default function ReadUsage({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.2, 3.2, 3.6, 3.2, 3.2]);
  const focus = [
    progress(at(1), 0.3, 0.3) * (1 - progress(at(2), 0, 0.3)),
    progress(at(2), 0.3, 0.3) * (1 - progress(at(3), 0, 0.3)),
    progress(at(3), 0.3, 0.3) * (1 - progress(at(4), 0, 0.3)),
  ];
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={330}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [3] },
          { at: beats[4].start, lines: [0, 1, 2, 3] },
        ]}
        underlines={[
          { line: 1, text: "read", color: colors.fixed, from: beats[1].start, to: beats[2].start },
          {
            line: 2,
            text: "write",
            color: colors.varying,
            from: beats[2].start,
            to: beats[3].start,
          },
          { line: 3, text: "after", color: colors.muted, from: beats[3].start, to: beats[4].start },
        ]}
      />
      <UsageCard
        {...CARD}
        values={["100,000", "0", "50"]}
        card={progress(at(0), 0.3, 0.5)}
        rows={[progress(at(1), 0.2, 0.5), progress(at(2), 0.2, 0.5), progress(at(3), 0.2, 0.5)]}
        focus={focus}
      />
      <Tile
        x={CARD.x + CARD.w / 2}
        y={rowCenter(CARD.y, 2) + 190}
        w={CARD.w}
        h={96}
        fill={colors.soft}
        lines={["入力の合計  100,050"]}
        font={34}
        color={colors.ink}
        amount={progress(at(4), 0.3, 0.5)}
      />
    </Stage>
  );
}
