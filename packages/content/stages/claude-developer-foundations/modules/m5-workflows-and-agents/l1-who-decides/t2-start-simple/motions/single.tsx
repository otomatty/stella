// 文と動きの対応 (左にコード、右に段の図)
// 0 「直すなら、1 回の呼び出しから始めます。」5 行すべてを明るくする。右に「1 回の呼び出し」の札 (青)。
// 1 「コードでは、規約の資料は system に入れます。」3 行目を明るくし system に紫の下線。
// 2 「答え方の例も、一緒に入れます。」3 行目のまま examples に紫の下線。
// 3 「評価のセットで、答えが足りているかを確かめます。」右に「評価のセット」の札と、1 回の呼び出しへの矢印。
// 4 「足りないと分かったときだけ、次の段へ進みます。」下に「ワークフロー」「エージェント」の札と、「足りないとき」の矢印。
// 5 「多くの用途は、この 1 回の呼び出しを磨けば足ります。」「1 回の呼び出し」の札をピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card } from "./lib/figure";
import { Arrow, Chip, colors } from "./lib/parts";
import { pulseOf } from "./lib/pulse";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "const response = await client.messages.create({",
  "  model, max_tokens: 1024,",
  "  system: returnPolicy + examples,",
  '  messages: [{ role: "user", content: question }],',
  "});",
];
const X = 1330;

export default function Single({ beats }: MotionProps) {
  const at = useBeats(beats, [2.6, 3.2, 2.6, 3.8, 3.6, 4.0]);
  const time = useSeconds();
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={360}
        width={976}
        time={time}
        fontSize={28}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2, 3, 4] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [0, 1, 2, 3, 4] },
          { at: beats[5].start, lines: [0, 1, 2, 3, 4] },
        ]}
        underlines={[
          { line: 2, text: "system", color: colors.claude, from: beats[1].start },
          { line: 2, text: "examples", color: colors.claude, from: beats[2].start },
        ]}
      />
      <Card
        x={X}
        y={290}
        w={400}
        h={120}
        title="1 回の呼び出し"
        color={colors.app}
        size={34}
        amount={progress(at(0), 0.2, 0.4)}
        frame={Math.max(pulseOf(at, 5, true), 0)}
      />
      <Card
        x={1730}
        y={290}
        w={300}
        h={120}
        title="評価のセット"
        color={colors.accent}
        size={32}
        amount={progress(at(3), 0, 0.4)}
      />
      <Arrow
        from={{ x: 1575, y: 290 }}
        to={{ x: 1545, y: 290 }}
        color={colors.accent}
        draw={progress(at(3), 0.4, 0.3)}
        width={6}
      />
      <Card
        x={X}
        y={560}
        w={400}
        h={120}
        title="ワークフロー"
        color={colors.ink}
        size={34}
        amount={progress(at(4), 0, 0.4)}
      />
      <Card
        x={X}
        y={830}
        w={400}
        h={120}
        title="エージェント"
        color={colors.ink}
        size={34}
        amount={progress(at(4), 0.5, 0.4)}
      />
      <Arrow
        from={{ x: X, y: 360 }}
        to={{ x: X, y: 490 }}
        color={colors.ink}
        draw={progress(at(4), 0, 0.4)}
      />
      <Arrow
        from={{ x: X, y: 630 }}
        to={{ x: X, y: 760 }}
        color={colors.ink}
        draw={progress(at(4), 0.5, 0.4)}
      />
      <Chip
        x={1640}
        y={425}
        text="足りないとき"
        color={colors.ink}
        font={26}
        amount={progress(at(4), 0, 0.4)}
      />
      <Chip
        x={1640}
        y={695}
        text="足りないとき"
        color={colors.ink}
        font={26}
        amount={progress(at(4), 0.5, 0.4)}
      />
    </Stage>
  );
}
