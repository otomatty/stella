// 文と動きの対応 (左にコード、右に往復の図)
// 0 「結果を送ると、Claude は次の応答を返します。」4 行目を明るくする。アプリ (青) から Claude (紫) へ tool_result の矢印。
// 1 「その stop_reason が、また tool_use のこともあります。」1 行目を明るくする。Claude からアプリへ tool_use の矢印。
// 2 「tool_use の間は、実行して返す処理を繰り返します。」1〜4 行目。2 本の矢印が順に光り、「くり返す」の札。
// (用語「ツール使用のループ」の文は共通処理が重ねて出す。以降の番号は beats の添字)
// 3 「end_turn になったら、答えが完成しています。」1・5・6 行目。Claude から下の答えの札へ矢印。
// 4 「今回は、1 回返しただけで、end_turn になりました。」6 行目。答えの札をピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, colors, Slip } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  'while (response.stop_reason === "tool_use") {',
  "  messages.push(assistant(response));",
  "  messages.push(user(runTools(response)));",
  "  response = await send(messages);",
  "}",
  "showAnswer(response);",
];

export default function Loop({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 3.4, 3.4, 3.2, 3.4]);
  const time = useSeconds();
  const pulse = progress(at(2), 0, 0.4);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={340}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3] },
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [0, 1, 2, 3, 4] },
          { at: beats[3].start, lines: [0, 5] },
          { at: beats[4].start, lines: [5] },
        ]}
        underlines={[{ line: 0, text: '"tool_use"', color: colors.accent, from: beats[1].start }]}
      />
      <Chip
        x={1280}
        y={330}
        text="Claude"
        color={colors.claude}
        solid
        font={40}
        amount={progress(at(0), 0, 0.4)}
      />
      <Chip
        x={1700}
        y={330}
        text="アプリ"
        color={colors.app}
        solid
        font={40}
        amount={progress(at(0), 0, 0.4)}
      />
      <Arrow
        from={{ x: 1590, y: 380 }}
        to={{ x: 1390, y: 380 }}
        color={colors.app}
        draw={progress(at(0), 0.6, 0.6)}
        width={8}
      />
      <text
        x={1490}
        y={430}
        textAnchor="middle"
        fontSize={26}
        fontFamily="monospace"
        fill={colors.ink}
        opacity={progress(at(0), 1.0, 0.4)}
      >
        tool_result
      </text>
      <Arrow
        from={{ x: 1390, y: 290 }}
        to={{ x: 1590, y: 290 }}
        color={colors.accent}
        draw={progress(at(1), 0.4, 0.6)}
        width={8}
      />
      <text
        x={1490}
        y={262}
        textAnchor="middle"
        fontSize={26}
        fontFamily="monospace"
        fill={colors.ink}
        opacity={progress(at(1), 0.8, 0.4)}
      >
        tool_use
      </text>
      <Chip x={1490} y={520} text="くり返す" color={colors.accent} solid font={30} amount={pulse} />
      <Arrow
        from={{ x: 1280, y: 390 }}
        to={{ x: 1280, y: 700 }}
        color={colors.claude}
        draw={progress(at(3), 0.4, 0.6)}
      />
      <text
        x={1330}
        y={620}
        fontSize={26}
        fontFamily="monospace"
        fill={colors.ink}
        opacity={progress(at(3), 0.8, 0.4)}
      >
        end_turn
      </text>
      <Slip
        x={1280}
        y={720}
        width={320}
        rows={[{ text: "出荷済みです", weight: 600 }]}
        fontSize={30}
        border={colors.claude}
        amount={progress(at(3), 1.0, 0.4)}
        frame={progress(at(4), 0.3, 0.3)}
      />
    </Stage>
  );
}
