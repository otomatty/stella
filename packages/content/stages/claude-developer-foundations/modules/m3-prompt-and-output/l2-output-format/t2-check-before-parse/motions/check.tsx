// 文と動きの対応 (左にコード、右に stop_reason の分かれ道)
// 0 「JSON として読む前に、stop_reason を確かめます。」2 行目を明るくし、上に「stop_reason を見る」の札と 3 本の線。
// 1 「end_turn なら、そのまま JSON として読みます。」5〜6 行目を明るくし、end_turn の先に緑の「JSON として読む」。
// 2 「それ以外は、読まずに、理由だけを返します。」3〜4 行目を明るくし、max_tokens・refusal の札が出る (先は空)。
// (用語「スキーマに合わない出力」の文は共通処理が重ねて出す。以降の番号は beats の添字)
// 3 「max_tokens なら、上限を上げて送り直します。」max_tokens の先に「上限を上げて送り直す」。
// 4 「refusal なら、拒否として利用者に伝えます。」refusal の先に「拒否として伝える」。
// 5 「最初の応答は、例外にならず、理由つきで返ります。」max_tokens の枝をピンクで囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Arrow, Card, Chip, Stage, colors, progress, useBeats, useTime } from "./lib/kit";

const lines = [
  "const response = await client.messages.create(req);",
  'if (response.stop_reason !== "end_turn") {',
  "  return { ok: false, reason: response.stop_reason };",
  "}",
  "const text = response.content[0].text;",
  "return { ok: true, data: JSON.parse(text) };",
];
const xs = [1200, 1460, 1720];
const names = ["end_turn", "max_tokens", "refusal"];

export default function Check({ beats }: MotionProps) {
  const at = useBeats(beats, 3);
  const time = useTime();
  const shown = [progress(at(0), 0.5, 0.4), progress(at(2), 0.2, 0.4), progress(at(2), 0.5, 0.4)];
  const boxes = [
    { text: ["JSON として", "読む"], color: colors.ok, amount: progress(at(1), 0.3, 0.4) },
    {
      text: ["上限を上げて", "送り直す"],
      color: colors.assistant,
      amount: progress(at(3), 0.2, 0.4),
    },
    { text: ["拒否として", "伝える"], color: colors.assistant, amount: progress(at(4), 0.2, 0.4) },
  ];
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={24}
        y={330}
        width={976}
        fontSize={28}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [4, 5] },
          { at: beats[2].start, lines: [2, 3] },
          { at: beats[3].start, lines: [2, 3] },
          { at: beats[4].start, lines: [2, 3] },
          { at: beats[5].start, lines: [1, 2, 3] },
        ]}
        underlines={[
          { line: 1, text: "stop_reason", color: colors.assistant, from: beats[0].start },
        ]}
      />
      <Card
        x={1460}
        y={190}
        w={460}
        h={100}
        amount={progress(at(0), 0.2, 0.4)}
        border={colors.assistant}
        rows={[{ text: "stop_reason を見る", weight: 600, color: colors.assistant }]}
        center
      />
      {xs.map((x, i) => (
        <g key={names[i]}>
          <Arrow
            from={{ x: 1460, y: 245 }}
            to={{ x, y: 405 }}
            color={colors.gray}
            draw={shown[i]}
            width={6}
          />
          <Chip
            x={x}
            y={450}
            text={names[i]}
            color={i === 0 ? colors.ok : colors.assistant}
            font={26}
            amount={shown[i]}
          />
          <Appear x={x} y={640} amount={boxes[i].amount}>
            <rect
              x={-115}
              y={-75}
              width={230}
              height={150}
              rx={18}
              fill="white"
              stroke={boxes[i].color}
              strokeWidth={5}
            />
            {boxes[i].text.map((t, row) => (
              <text
                key={t}
                y={row * 44 - 8}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={30}
                fontWeight={600}
                fill={colors.ink}
              >
                {t}
              </text>
            ))}
          </Appear>
          {i > 0 ? (
            <Arrow
              from={{ x, y: 490 }}
              to={{ x, y: 555 }}
              color={colors.ink}
              draw={boxes[i].amount}
              width={5}
            />
          ) : (
            <Arrow
              from={{ x, y: 490 }}
              to={{ x, y: 555 }}
              color={colors.ink}
              draw={boxes[0].amount}
              width={5}
            />
          )}
        </g>
      ))}
      <rect
        x={1325}
        y={405}
        width={270}
        height={325}
        rx={22}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={progress(at(5), 0.2, 0.4)}
      />
    </Stage>
  );
}
