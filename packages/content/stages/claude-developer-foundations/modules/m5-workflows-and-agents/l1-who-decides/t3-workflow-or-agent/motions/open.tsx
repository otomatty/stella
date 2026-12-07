// 文と動きの対応 (左にコード、右に 2 つの依頼の手順)
// 0 「3 つ目は、調べた結果によって、次に調べることが変わります。」5 行すべてを明るくする。
// 1 「ある日の依頼は、注文を調べるだけで、原因が分かりました。」右上に「注文を調べる → 返信」の 2 枚の札。
// 2 「別の日の依頼は、配送記録も、調べることになりました。」右下に 3 枚の札 (注文・配送記録・返信)。
// 3 「必要な手順の数は、やってみないと決まりません。」2〜4 行目を明るくし、下 2 段の札の下にピンクの「手順の数が決まらない」の札。
// 4 「手順を前もって書けない仕事は、エージェントに任せます。」5 行すべてを明るくし、紫の「エージェントに任せる」の札に替わる。
// 5 「ただし、エージェントは、速さと費用を引き換えにします。」灰色の「速さと費用を引き換える」の札に替わる。
// 6 「手順を書けるなら、ワークフローで足ります。」青の「書けるなら、ワークフロー」の札に替わる。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, Label } from "./lib/figure";
import { Arrow, Chip, colors } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "let response = await askClaude(messages);",
  'while (response.stop_reason === "tool_use") {',
  "  const results = await runTools(response.content);",
  "  response = await askClaude(messages, results);",
  "}",
];
const rowA = ["注文を調べる", "返信"];
const rowB = ["注文を調べる", "配送記録を見る", "返信"];

function Chain({ y, steps, amount }: { y: number; steps: string[]; amount: number }) {
  const gap = 270;
  const x0 = 1470 - ((steps.length - 1) * gap) / 2;
  return (
    <g>
      {steps.map((title, i) => (
        <g key={title}>
          <Card
            x={x0 + i * gap}
            y={y}
            w={210}
            h={90}
            title={title}
            color={i === steps.length - 1 ? colors.claude : colors.app}
            size={26}
            amount={amount}
          />
          {i < steps.length - 1 ? (
            <Arrow
              from={{ x: x0 + i * gap + 110, y }}
              to={{ x: x0 + (i + 1) * gap - 110, y }}
              color={colors.claude}
              draw={amount}
              width={5}
            />
          ) : null}
        </g>
      ))}
    </g>
  );
}

export default function Open({ beats }: MotionProps) {
  const at = useBeats(beats, [4.4, 4.4, 4.4, 3.4, 4.0, 4.2, 3.2]);
  const time = useSeconds();
  const chips = [
    { text: "手順の数が決まらない", color: colors.accent, from: 3, to: 4 },
    { text: "エージェントに任せる", color: colors.claude, from: 4, to: 5 },
    { text: "速さと費用を引き換える", color: colors.ink, from: 5, to: 6 },
    { text: "書けるなら、ワークフロー", color: colors.app, from: 6, to: 99 },
  ];
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={380}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2, 3, 4] },
          { at: beats[3].start, lines: [1, 2, 3] },
          { at: beats[4].start, lines: [0, 1, 2, 3, 4] },
        ]}
      />
      <Label x={1470} y={190} text="ある日の依頼" size={30} amount={progress(at(1), 0, 0.4)} />
      <Chain y={290} steps={rowA} amount={progress(at(1), 0.3, 0.5)} />
      <Label x={1470} y={470} text="別の日の依頼" size={30} amount={progress(at(2), 0, 0.4)} />
      <Chain y={570} steps={rowB} amount={progress(at(2), 0.3, 0.5)} />
      {chips.map((c) => (
        <Chip
          key={c.text}
          x={1470}
          y={820}
          text={c.text}
          color={c.color}
          solid
          amount={progress(at(c.from), 0.2, 0.4)}
          opacity={1 - (c.to < 99 ? progress(at(c.to), 0, 0.2) : 0)}
        />
      ))}
    </Stage>
  );
}
