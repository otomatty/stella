// 文と動きの対応 (左にコード、右に図)
// 0 「次は、手順を Claude に任せる作りです。」5 行すべてを明るくする。右に Claude の札 (紫)。
// 1 「Claude は、使いたいツールを、応答で求めます。」1 行目を明るくする。アプリの札 (青) と、Claude からアプリへ向かう矢印 (tool_use)。
// 2 「stop_reason が tool_use の間、ループが続きます。」2 行目を明るくし stop_reason に紫・tool_use にピンクの下線。tool_use の札をピンクで塗る。
// 3 「アプリがツールを実行し、結果を Claude に返します。」3〜4 行目を明るくする。アプリの札をピンクの枠で囲み、アプリから Claude へ戻る矢印 (結果)。
// 4 「コードには、どのツールを何回使うかが書かれていません。」2〜4 行目を明るくする。「ツールの順番」の点線の札に赤の✕。
// 5 「次に何をするかを、Claude が決めています。」Claude の札をピンクの枠で囲み、紫の「次を決めるのは、Claude」の札。
// 6 「stop_reason が end_turn になると、ループが終わります。」2 行目を明るくし stop_reason に紫の下線。Claude から end_turn の札へ矢印。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, Label } from "./lib/figure";
import { Arrow, Chip, colors, Cross, Slip } from "./lib/parts";
import { pulseOf } from "./lib/pulse";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "let response = await askClaude(messages);",
  'while (response.stop_reason === "tool_use") {',
  "  const results = await runTools(response.content);",
  "  response = await askClaude(messages, results);",
  "}",
];
const X = 1460;

export default function Agent({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 3.4, 3.8, 3.8, 4.4, 3.2, 4.4]);
  const time = useSeconds();
  const toolUse = progress(at(2), 0.2, 0.4);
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
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [1] },
          { at: beats[3].start, lines: [2, 3] },
          { at: beats[4].start, lines: [1, 2, 3] },
          { at: beats[5].start, lines: [1, 2, 3] },
          { at: beats[6].start, lines: [1] },
        ]}
        underlines={[
          { line: 1, text: "stop_reason", color: colors.claude, from: beats[2].start },
          { line: 1, text: "tool_use", color: colors.accent, from: beats[2].start },
        ]}
      />
      <Card
        x={X}
        y={300}
        w={300}
        h={130}
        title="Claude"
        color={colors.claude}
        size={38}
        amount={progress(at(0), 0.3, 0.4)}
        frame={pulseOf(at, 5)}
      />
      <Card
        x={X}
        y={700}
        w={300}
        h={130}
        title="アプリ"
        color={colors.app}
        size={38}
        amount={progress(at(1), 0.3, 0.4)}
        frame={pulseOf(at, 3)}
      />
      <Arrow
        from={{ x: 1400, y: 380 }}
        to={{ x: 1400, y: 620 }}
        color={colors.accent}
        draw={progress(at(1), 0.5, 0.5)}
      />
      <Chip
        x={1270}
        y={500}
        text="tool_use"
        color={colors.accent}
        mono
        font={28}
        solid={toolUse > 0.5}
        amount={progress(at(1), 0.8, 0.4)}
      />
      <Arrow
        from={{ x: 1520, y: 620 }}
        to={{ x: 1520, y: 380 }}
        color={colors.ink}
        draw={progress(at(3), 0.5, 0.5)}
      />
      <Label x={1650} y={510} text="結果" size={30} amount={progress(at(3), 0.8, 0.4)} />
      <Slip
        x={X}
        y={785}
        width={420}
        rows={[{ text: "ツールの順番", color: colors.ink }]}
        fontSize={28}
        dashed
        amount={progress(at(4), 0.2, 0.4)}
        opacity={1 - progress(at(5), 0, 0.4) * 0.5}
      />
      <Cross x={X + 250} y={825} amount={progress(at(4), 0.8, 0.3)} />
      <Chip
        x={X}
        y={925}
        text="次を決めるのは、Claude"
        color={colors.claude}
        solid
        amount={progress(at(5), 0.4, 0.4)}
      />
      <Arrow
        from={{ x: 1610, y: 300 }}
        to={{ x: 1680, y: 300 }}
        color={colors.ink}
        draw={progress(at(6), 0.3, 0.4)}
      />
      <Appear x={1775} y={300} amount={progress(at(6), 0.5, 0.4)}>
        <rect
          x={-100}
          y={-34}
          width={200}
          height={68}
          rx={14}
          fill="white"
          stroke={colors.ink}
          strokeWidth={4}
        />
        <text
          y={10}
          textAnchor="middle"
          fontFamily='"JetBrains Mono", monospace'
          fontSize={28}
          fontWeight={600}
          fill={colors.ink}
        >
          end_turn
        </text>
      </Appear>
    </Stage>
  );
}
