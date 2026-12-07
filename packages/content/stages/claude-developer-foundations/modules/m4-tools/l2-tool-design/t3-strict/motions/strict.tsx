// 文と動きの対応 (左にコード、右に届く input の札とアプリ)
// 0 「input_schema には、order_id を文字列と書いてあります。」5 行目を明るくし、string に紫の下線。
// 1 「それでも、届く input が、この形になるとは限りません。」右上に数が入った札 (赤)、アプリへの矢印と赤の ✕。
// 2 「型の違う値が届いたり、必須の項目が欠けたりすることがあります。」右下に空の札 (赤)、同じく ✕。
// 3 「ツールの定義に、strict: true を足します。」2 行目が strict: true に書き換わり、明るくなる。
// (用語「strict」の文は共通処理が重ねる。以降は beats の添字)
// 4 「tool_use の input が、input_schema どおりに届きます。」赤い札が消え、文字列の札 (緑) と緑の○。
// 5 「order_id は、必ず文字列で届きます。」5 行目を明るくし、緑の札の order_id の値を示す。
// 6 「required の項目も、欠けずに届きます。」6 行目を明るくし、下にも緑の札と緑の○。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, Mark, Slip, Stage, colors, progress, useBeats, useTime } from "./lib/kit";

const code = [
  'name: "get_order_status",',
  "description,",
  "input_schema: {",
  '  type: "object",',
  '  properties: { order_id: { type: "string" } },',
  '  required: ["order_id"],',
  "},",
];
const Y = [430, 650];

export default function Strict({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 3.6, 4.4, 3.0, 4.0, 3.0, 3.2]);
  const time = useTime();
  const fixed = progress(at(4), 0, 0.4);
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
          { at: beats[0].start, lines: [4] },
          { at: beats[1].start, lines: [2, 3, 4, 5] },
          { at: beats[3].start, lines: [1] },
          { at: beats[4].start, lines: [1, 2, 3, 4, 5] },
          { at: beats[5].start, lines: [4] },
          { at: beats[6].start, lines: [5] },
        ]}
        underlines={[
          { line: 4, text: "string", color: colors.assistant, from: beats[0].start },
          { line: 1, text: "strict", color: colors.accent, from: beats[3].start },
        ]}
        swaps={[{ line: 1, to: "strict: true,", at: beats[3].start }]}
      />
      <Slip
        x={1290}
        y={Y[0]}
        width={470}
        font={26}
        title="届いた input"
        rows={[{ text: '{ "order_id": 1042 }', color: colors.error }]}
        amount={progress(at(1), 0.2, 0.4) * (1 - fixed)}
        state="bad"
      />
      <Slip
        x={1290}
        y={Y[1]}
        width={470}
        font={26}
        rows={[{ text: "{ }", color: colors.error }]}
        amount={progress(at(2), 0.2, 0.4) * (1 - progress(at(6), 0, 0.4))}
        state="bad"
      />
      <Slip
        x={1290}
        y={Y[0]}
        width={470}
        font={26}
        title="届いた input"
        rows={[{ text: '{ "order_id": "A-1042" }', color: colors.ok }]}
        amount={fixed}
        state="ok"
      />
      <Slip
        x={1290}
        y={Y[1]}
        width={470}
        font={26}
        rows={[{ text: '{ "order_id": "B-2077" }', color: colors.ok }]}
        amount={progress(at(6), 0.2, 0.4)}
        state="ok"
      />
      {[0, 1].map((i) => (
        <g key={Y[i]}>
          <Arrow
            from={{ x: 1550, y: Y[i] }}
            to={{ x: 1640, y: Y[i] }}
            color={colors.muted}
            draw={progress(at(i === 0 ? 1 : 2), 0.5, 0.3)}
          />
          <Chip
            x={1760}
            y={Y[i]}
            text="アプリ"
            color={colors.user}
            font={28}
            amount={progress(at(1), 0.3, 0.4)}
          />
        </g>
      ))}
      <Mark x={1760} y={Y[0] - 56} kind="ng" amount={progress(at(1), 0.9, 0.3) * (1 - fixed)} />
      <Mark
        x={1760}
        y={Y[1] - 56}
        kind="ng"
        amount={progress(at(2), 0.9, 0.3) * (1 - progress(at(6), 0, 0.4))}
      />
      <Mark x={1760} y={Y[0] - 56} kind="ok" amount={progress(at(4), 0.5, 0.3)} />
      <Mark x={1760} y={Y[1] - 56} kind="ok" amount={progress(at(6), 0.6, 0.3)} />
    </Stage>
  );
}
