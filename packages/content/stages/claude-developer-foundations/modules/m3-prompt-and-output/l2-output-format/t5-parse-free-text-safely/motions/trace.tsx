// 文と動きの対応 (左に読むコード、右に 3 通の返信を 1 つずつたどる)
// 0 「1 通目は、タグが 1 組だけです。」1〜2 行目を明るくし、1 通目の返信と、関門「タグが 1 組だけ」に緑の○。
// 1 「中の ID は、転送先の一覧にあります。」3 行目を明るくし、関門「転送先の一覧にある」に緑の○。
// 2 「RETURNS は一覧にあるので、返品窓口へ転送します。」4 行目を明るくし、「返品窓口へ転送」の札。
// (用語「防御的パース」の文は共通処理が重ねて出す。以降の番号は beats の添字)
// 3 「2 通目は、タグが 2 組あります。」2 通目に入れ替わり、関門「タグが 1 組だけ」に赤の✕。2 行目を明るくする。
// 4 「どちらが担当か決められないので、作り直します。」「形を指定して作り直す」の札。
// 5 「3 通目は、ID が一覧にありません。」3 通目に入れ替わり、1 つ目に○、「転送先の一覧にある」に赤の✕。3 行目を明るくする。
// 6 「一覧にない ID は、転送せずに担当者へ回します。」「担当者に回す」の札。
// 7 「読めない応答は、推測せず、作り直すか担当者に回します。」3 つの札を並べて見せる。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, Chip, Mark, Stage, colors, progress, useBeats, useTime } from "./lib/kit";

const lines = [
  'const ids = readTags(text, "team");',
  "if (ids.length !== 1) return retryOrHuman();",
  "if (!teams.includes(ids[0])) return toHuman();",
  "forward(ids[0]);",
];
const X = 1450;
const gates = ["タグが 1 組だけ", "転送先の一覧にある"];
const replies = [
  ["<team>RETURNS</team>", "返品の問い合わせなので、返品窓口です。"],
  ["<team>SHIPPING</team>", "<team>RETURNS</team>"],
  ["<team>SUPPORT</team>", "問い合わせの内容から、担当を決めました。"],
];

export default function Trace({ beats }: MotionProps) {
  const at = useBeats(beats, 3);
  const time = useTime();
  const r = at(5) > 0 ? 2 : at(3) > 0 ? 1 : 0;
  const mark = (gate: number) => {
    if (r === 0) return { kind: "ok" as const, amount: progress(at(gate), 0.2, 0.4) };
    if (r === 1)
      return gate === 0 ? { kind: "ng" as const, amount: progress(at(3), 0.4, 0.4) } : null;
    return gate === 0
      ? { kind: "ok" as const, amount: progress(at(5), 0.2, 0.3) }
      : { kind: "ng" as const, amount: progress(at(5), 0.7, 0.4) };
  };
  const result =
    r === 0
      ? { text: "返品窓口へ転送", color: colors.ok, amount: progress(at(2), 0.3, 0.4) }
      : r === 1
        ? {
            text: "形を指定して作り直す",
            color: colors.assistant,
            amount: progress(at(4), 0.2, 0.4),
          }
        : { text: "担当者に回す", color: colors.error, amount: progress(at(6), 0.2, 0.4) };
  const [first, second] = replies[r];
  const all = progress(at(7), 0, 0.4);
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={24}
        y={380}
        width={976}
        fontSize={28}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [1] },
          { at: beats[4].start, lines: [1] },
          { at: beats[5].start, lines: [2] },
          { at: beats[6].start, lines: [2] },
          { at: beats[7].start, lines: [1, 2] },
        ]}
        underlines={[{ line: 0, text: "readTags", color: colors.assistant, from: beats[0].start }]}
      />
      <Card
        x={X}
        y={230}
        w={820}
        h={150}
        title={`${r + 1} 通目の返信`}
        amount={progress(at(0), 0, 0.4)}
        rows={[
          { text: first, mono: true, size: 30, color: colors.assistant },
          {
            text: second,
            mono: second.startsWith("<"),
            size: second.startsWith("<") ? 30 : 28,
            color: second.startsWith("<") ? colors.assistant : colors.ink,
          },
        ]}
      />
      {gates.map((g, i) => {
        const m = mark(i);
        return (
          <g key={g}>
            <Card
              x={X}
              y={440 + i * 130}
              w={600}
              h={90}
              amount={progress(at(0), 0.2 + i * 0.2, 0.4)}
              rows={[{ text: g, size: 30, weight: 600 }]}
              center
            />
            {m ? <Mark x={X + 350} y={440 + i * 130} kind={m.kind} amount={m.amount} /> : null}
          </g>
        );
      })}
      <Chip
        x={X}
        y={760}
        text={result.text}
        color={result.color}
        solid
        font={30}
        amount={result.amount}
      />
      <rect
        x={X - 430}
        y={90}
        width={860}
        height={730}
        rx={26}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={all}
      />
    </Stage>
  );
}
