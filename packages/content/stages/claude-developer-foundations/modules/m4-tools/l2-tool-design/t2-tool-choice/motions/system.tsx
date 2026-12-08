// 文と動きの対応 (左にコード、右に system の指示から呼び出しまで)
// 0 「tool_choice は、auto のままにします。」4 行目を明るくし、auto に紫の下線。
// 1 「system に、調べてから答える指示を書きます。」2 行目を明るくし、右に system の札。
// 2 「Claude は、この指示を読んで、get_order_status を呼びます。」札 → Claude → ツールの札へ矢印、緑の○。
// 3 「調べた結果をもとに、利用者に答えます。」ツールの下に、答えの札。
// 4 「指示を強めるほど、ツールは呼ばれやすくなります。」system の札の下に、強めた指示の札。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, Mark, Stage, colors, progress, useBeats, useTime } from "./lib/kit";

const code = [
  "const request = {",
  '  system: "調べてから答えてください。",',
  "  tools: [getOrderStatus],",
  '  tool_choice: { type: "auto" },',
  "};",
];

export default function System({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 3.0, 4.0, 3.0, 3.6]);
  const time = useTime();
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={300}
        width={900}
        fontSize={34}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [1, 2] },
          { at: beats[3].start, lines: [2] },
          { at: beats[4].start, lines: [1] },
        ]}
        underlines={[
          { line: 3, text: "auto", color: colors.assistant, from: beats[0].start },
          { line: 1, text: "調べてから答えてください", color: colors.accent, from: beats[1].start },
        ]}
      />
      <Chip
        x={1100}
        y={400}
        text="system: 調べてから答える"
        color={colors.accent}
        font={28}
        amount={progress(at(1), 0.3, 0.4)}
      />
      <Arrow
        from={{ x: 1290, y: 400 }}
        to={{ x: 1400, y: 400 }}
        color={colors.accent}
        draw={progress(at(2), 0.1, 0.4)}
      />
      <Chip
        x={1500}
        y={400}
        text="Claude"
        color={colors.assistant}
        solid
        font={30}
        amount={progress(at(2), 0, 0.3)}
      />
      <Arrow
        from={{ x: 1590, y: 400 }}
        to={{ x: 1650, y: 520 }}
        color={colors.assistant}
        draw={progress(at(2), 1.0, 0.5)}
      />
      <Chip
        x={1650}
        y={570}
        text="get_order_status"
        color={colors.assistant}
        mono
        font={26}
        amount={progress(at(2), 1.2, 0.4)}
      />
      <Mark x={1650} y={510} kind="ok" amount={progress(at(2), 1.8, 0.3)} />
      <Arrow
        from={{ x: 1650, y: 620 }}
        to={{ x: 1650, y: 720 }}
        color={colors.muted}
        draw={progress(at(3), 0.2, 0.4)}
      />
      <Chip
        x={1650}
        y={780}
        text="配送中です"
        color={colors.assistant}
        font={30}
        amount={progress(at(3), 0.5, 0.4)}
      />
      <Chip
        x={1100}
        y={560}
        text="必ず先に調べてください"
        color={colors.accent}
        solid
        font={28}
        amount={progress(at(4), 0.2, 0.4)}
      />
    </Stage>
  );
}
