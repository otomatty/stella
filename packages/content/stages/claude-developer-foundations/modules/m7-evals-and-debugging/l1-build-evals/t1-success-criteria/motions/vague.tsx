// 文と動きの対応 (左にコード、右に返答の札)
// 0 「基準が、いい回答の一言だけだとします。」2 行目を明るくし「いい回答」に下線。
// 1 「プロンプトを直す前と後で、返答が二つ並びました。」右に直す前・後の返答が出る。
// 2 「どちらがいい回答なのか、決められません。」ピンクの「?」。
// 3 「測り方も、目標も、決まっていないからです。」3〜4 行目を明るくする。
// 4 「これでは、良くなったかを、数字で言えません。」2〜4 行目を明るくする。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Panel, progress, QuestionMark, Stage, useBeats, useTime } from "./lib/kit";
import { PANE, vagueLines } from "./lib/criteria";

export default function Vague({ beats }: MotionProps) {
  const at = useBeats(beats, [3, 3.6, 2.8, 3.4, 3.4]);
  const time = useTime();
  return (
    <Stage>
      <CodePane
        lines={vagueLines}
        {...PANE}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [1] },
          { at: beats[3].start, lines: [2, 3] },
          { at: beats[4].start, lines: [1, 2, 3] },
        ]}
        underlines={[{ line: 1, text: "いい回答", color: colors.claude, from: beats[0].start }]}
      />
      <Panel x={1060} y={250} w={780} h={190} amount={progress(at(1), 0.1, 0.4)}>
        <text x={30} y={52} fontSize={28} fill={colors.soft}>
          直す前の返答
        </text>
        <text x={30} y={128} fontSize={38} fontWeight={600} fill={colors.claude}>
          返品できます。
        </text>
      </Panel>
      <Panel x={1060} y={500} w={780} h={190} amount={progress(at(1), 1.2, 0.4)}>
        <text x={30} y={52} fontSize={28} fill={colors.soft}>
          直した後の返答
        </text>
        <text x={30} y={128} fontSize={38} fontWeight={600} fill={colors.claude}>
          到着後 14 日以内なら、返品できます。
        </text>
      </Panel>
      <QuestionMark x={1450} y={900} amount={progress(at(2), 0, 0.4)} size={150} />
    </Stage>
  );
}
