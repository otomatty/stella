// 文と動きの対応 (答え)
// 0 「答えは B です。」B に緑の○。
// 1 「シークレットは、名前を参照して使います。」3 行目の ____ が式に書き換わり、紫の下線。
// 2 「A は、キーがリポジトリに残るので違います。」A に赤の✕。
// 3 「C は、キーがないと CI で認証できないので違います。」C に赤の✕。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/choices";
import { Card, colors, LockGlyph, Tag } from "./lib/parts";
import { progress, Stage, useBeats, useTime } from "./lib/shared";
import { QUIZ_LINES } from "./quiz";

export default function Answer({ beats }: MotionProps) {
  const time = useTime();
  const at = useBeats(beats, [1, 3, 2.8, 2.8]);
  return (
    <Stage>
      <CodePane
        lines={QUIZ_LINES}
        x={30}
        y={300}
        width={1040}
        time={time}
        lit={[{ at: beats[1].start, lines: [2] }]}
        underlines={[
          { line: 2, text: "secrets.ANTHROPIC_API_KEY", color: colors.key, from: beats[1].start },
        ]}
        swaps={[
          {
            line: 2,
            to: "    anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}",
            at: beats[1].start,
          },
        ]}
      />
      <Card x={30} y={560} w={1040} h={170}>
        <text x={36} y={62} fontSize={30} fontWeight={600} fill={colors.ink}>
          リポジトリのシークレット
        </text>
      </Card>
      <Tag x={66} y={668} text="ANTHROPIC_API_KEY" fill={colors.key} />
      <LockGlyph x={1010} y={640} />
      <Choices
        answer={progress(at(0), 0, 0.4)}
        marks={[progress(at(2), 0, 0.4), 0, progress(at(3), 0, 0.4)]}
      />
    </Stage>
  );
}
