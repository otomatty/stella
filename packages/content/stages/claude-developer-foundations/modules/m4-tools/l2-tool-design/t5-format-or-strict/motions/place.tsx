// 文と動きの対応 (左にコード、右に応答の 2 つのブロック。strict は紫、output_config.format は青)
// 0 「応答には、tool_use ブロックと、text ブロックが入ります。」右に 2 つの札 (tool_use の input・text の本文) が出る。
// 1 「答えの本文の形は、output_config の format で決めます。」5〜7 行目を明るくし、青の矢印が text の札へ。札が青い枠になる。
// 2 「ところが、これでは、ツールの input の形は変わりません。」tool_use の札の値が数になり赤い枠、矢印は届かず ✕。
// 3 「ツールの input の形は、ツールの定義の strict で決めます。」3・4 行目を明るくし、strict に紫の下線、紫の矢印が tool_use の札へ。値が文字列になり緑の枠。
// 4 「2 つは決める相手が違うので、同じリクエストに書けます。」3〜7 行目を明るくする。
// 5 「スキーマの決まりは、どちらも同じです。」2 枚の札の間に「同じスキーマの決まり」。
// 6 「ツールの呼び出しも、最後の答えも、スキーマどおりです。」2 枚の札に緑の○。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, Mark, Slip, Stage, colors, progress, useBeats, useTime } from "./lib/kit";

const code = [
  "{",
  "  model, max_tokens: 1024, messages,",
  '  tools: [{ name: "get_order_status",',
  "    strict: true, input_schema }],",
  "  output_config: { format: {",
  '    type: "json_schema", schema: replySchema,',
  "  } },",
  "}",
];
const SX = 1450;
const YA = 330;
const YB = 700;

export default function Place({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 3.8, 3.8, 4.2, 4.0, 3.0, 3.6]);
  const time = useTime();
  const bad = progress(at(2), 0.4, 0.3);
  const fixed = progress(at(3), 0.8, 0.4);
  const stateA = fixed > 0.5 ? "ok" : bad > 0.5 ? "bad" : "none";
  const stateB = at(1) > 0.5 ? "ok" : "none";
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={290}
        width={976}
        fontSize={30}
        time={time}
        lit={[
          { at: beats[1].start, lines: [4, 5, 6] },
          { at: beats[3].start, lines: [2, 3] },
          { at: beats[4].start, lines: [2, 3, 4, 5, 6] },
          { at: beats[6].start, lines: [1, 2, 3, 4, 5, 6] },
        ]}
        underlines={[
          { line: 4, text: "output_config", color: colors.user, from: beats[1].start },
          { line: 3, text: "strict", color: colors.assistant, from: beats[3].start },
        ]}
      />
      <Slip
        x={SX}
        y={YA}
        width={470}
        font={26}
        title="tool_use の input"
        rows={[{ text: '{ "order_id": "A-1042" }', color: colors.ink }]}
        amount={progress(at(0), 0.2, 0.4) * (1 - bad * (1 - fixed))}
        state={stateA}
      />
      <Slip
        x={SX}
        y={YA}
        width={470}
        font={26}
        title="tool_use の input"
        rows={[{ text: '{ "order_id": 1042 }', color: colors.error }]}
        amount={bad * (1 - fixed)}
        state="bad"
      />
      <Slip
        x={SX}
        y={YB}
        width={470}
        font={26}
        title="text の本文"
        rows={[{ text: '{ "status": "shipped" }' }]}
        amount={progress(at(0), 0.5, 0.4)}
        state={stateB}
      />
      <Arrow
        from={{ x: 1030, y: 560 }}
        to={{ x: 1200, y: YB }}
        color={colors.user}
        draw={progress(at(1), 0.3, 0.5)}
      />
      <Arrow
        from={{ x: 1030, y: 400 }}
        to={{ x: 1200, y: YA }}
        color={colors.assistant}
        draw={progress(at(3), 0.2, 0.5)}
      />
      <Mark
        x={1100}
        y={YA - 20}
        kind="ng"
        amount={progress(at(2), 0.5, 0.3) * (1 - progress(at(3), 0, 0.3))}
      />
      <Chip
        x={SX}
        y={515}
        text="同じスキーマの決まり"
        color={colors.accent}
        font={28}
        amount={progress(at(5), 0.2, 0.4)}
      />
      <Mark x={SX + 290} y={YA} kind="ok" amount={progress(at(6), 0.2, 0.3)} />
      <Mark x={SX + 290} y={YB} kind="ok" amount={progress(at(6), 0.4, 0.3)} />
    </Stage>
  );
}
