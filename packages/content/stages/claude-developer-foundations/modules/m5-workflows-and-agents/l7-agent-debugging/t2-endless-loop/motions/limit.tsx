// 文と動きの対応 (左にループのコード、右に回数の図)。コードは同じ枠の中で書き換える。
// 0 「回数の上限は、ループの条件に足します。」1 行目を n++ < LIMIT の条件に書き換える。右に 1〜5 の丸が並び、5 番目に赤い点線の輪と「上限」。
// 1 「どんな失敗でも、回数が上限になれば、止まります。」丸が 1 から順に黒く塗られ、5 番目が赤くなり「ここで止まる」の札。
// 2 「SDK に任せるループでは、maxTurns で回数を決めます。」下の 1 行目 (maxTurns・回数の上限) をピンクの枠で囲む。
// 3 「費用の上限は、maxBudgetUsd で決めます。」2 行目 (maxBudgetUsd・費用の上限) を囲む。
// 4 「上限で止まった結果は、error_max_turns で分かります。」3 行目 (error_max_turns・止まった結果) を囲む。
import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { failing, limitedHead, PANE, stopLine } from "./lib/code-lines";
import { Chip, colors, Frame, MONO } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const XS = [1130, 1300, 1470, 1640, 1810];
const ROWS = [
  { y: 560, chip: "maxTurns", text: "回数の上限" },
  { y: 690, chip: "maxBudgetUsd", text: "費用の上限" },
  { y: 820, chip: "error_max_turns", text: "上限で止まった結果" },
];

const lines = failing.map((line, i) => (i === 2 ? stopLine : line));

export default function Limit({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 3.6, 3.4, 2.6, 3.4]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={lines}
        {...PANE}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [0] },
        ]}
        swaps={[{ line: 0, to: limitedHead, at: beats[0].start + 0.3 }]}
        underlines={[{ line: 0, text: "LIMIT", color: colors.accent, from: beats[0].start + 1.2 }]}
      />
      {XS.map((x, i) => {
        const last = i === XS.length - 1;
        const filled = progress(at(1), 0.3 + i * 0.4, 0.3);
        return (
          <Appear key={x} x={x} y={250} amount={progress(at(0), 0.4 + i * 0.1, 0.4)}>
            <circle r={46} fill={last ? colors.error : colors.ink} opacity={filled} />
            <circle
              r={46}
              fill="none"
              stroke={last ? colors.error : colors.gray}
              strokeWidth={last ? 6 : 5}
              strokeDasharray={last ? "10 8" : undefined}
            />
            <text
              y={14}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize={42}
              fontWeight={700}
              fill={filled > 0.5 ? "white" : colors.ink}
            >
              {i + 1}
            </text>
          </Appear>
        );
      })}
      <Appear x={1810} y={350} amount={progress(at(0), 1.0, 0.4)}>
        <text textAnchor="middle" fontSize={30} fontWeight={600} fill={colors.error}>
          上限
        </text>
      </Appear>
      <Chip
        x={1740}
        y={430}
        text="ここで止まる"
        color={colors.error}
        solid
        font={30}
        amount={progress(at(1), 2.2, 0.4)}
      />
      {ROWS.map((row, i) => (
        <g key={row.chip}>
          <Chip
            x={1290}
            y={row.y}
            text={row.chip}
            color={colors.ink}
            font={30}
            mono
            amount={progress(at(i + 2), 0, 0.4)}
          />
          <Appear x={1490} y={row.y} amount={progress(at(i + 2), 0.2, 0.4)}>
            <text y={11} fontSize={30} fontWeight={600} fill={colors.ink}>
              {row.text}
            </text>
          </Appear>
          <Frame
            x={1090}
            y={row.y - 56}
            width={800}
            height={112}
            amount={progress(at(i + 2), 0.5, 0.3) * (i < 2 ? 1 - progress(at(i + 3), 0, 0.3) : 1)}
          />
        </g>
      ))}
    </Stage>
  );
}
