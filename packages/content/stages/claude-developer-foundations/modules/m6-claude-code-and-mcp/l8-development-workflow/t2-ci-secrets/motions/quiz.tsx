// 文と動きの対応 (問題)
// 0 「在庫レポートを要約するワークフローに、キーを渡します。」左にコード 3 行 (キーの値の位置は ____)。
// 1 「キーは、リポジトリのシークレットに登録済みです。」下に、錠と紫の札 ANTHROPIC_API_KEY の枠。
// 2 「ワークフローの anthropic_api_key には、何を書けばよいでしょうか。」A・B・C が順に出る。3 行目をピンクで明るくする。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/choices";
import { Card, colors, LockGlyph, Tag } from "./lib/parts";
import { progress, Stage, useBeats, useTime } from "./lib/shared";

export const QUIZ_LINES = [
  "- uses: anthropics/claude-code-action@v1",
  "  with:",
  "    anthropic_api_key: ____",
];

export default function Quiz({ beats }: MotionProps) {
  const time = useTime();
  const at = useBeats(beats, [2.6, 2.6, 3.2]);
  const store = progress(at(1), 0, 0.5);
  return (
    <Stage>
      <g opacity={progress(at(0), 0, 0.5)}>
        <CodePane
          lines={QUIZ_LINES}
          x={30}
          y={300}
          width={1040}
          time={time}
          lit={[{ at: beats[2].start, lines: [2] }]}
        />
      </g>
      <Card x={30} y={560} w={1040} h={170} amount={store}>
        <text x={36} y={62} fontSize={30} fontWeight={600} fill={colors.ink}>
          リポジトリのシークレット
        </text>
      </Card>
      <Tag x={66} y={668} text="ANTHROPIC_API_KEY" fill={colors.key} amount={store} />
      <LockGlyph x={1010} y={640} />
      <Choices amounts={[0, 1, 2].map((i) => progress(at(2), 0.5 + i * 0.55, 0.4))} />
    </Stage>
  );
}
