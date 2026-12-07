// 文と動きの対応 (左にコード、右に青い 3 つの札)
// 0 「自分で書いたループでは、ツールを実行するのも、アプリです。」3 行目を明るくし runTools に青の下線。「ツールを実行」の札が出る。
// 1 「結果を会話に足すのも、アプリです。」2・3 行目を明るくする。「会話に足す」の札が出る。
// 2 「Claude に送り直すのも、アプリです。」4 行目を明るくし send に青の下線。「Claude に送る」の札が出る。
// 3 「回すかどうかを見る条件も、アプリが書きます。」1 行目を明るくし、くり返しの矢印が出る。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { LoopDiagram } from "./lib/loop";
import { colors } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  'while (response.stop_reason === "tool_use") {',
  "  messages.push(assistant(response));",
  "  messages.push(user(runTools(response)));",
  "  response = await send(messages);",
  "}",
  "showAnswer(response);",
];

export default function OwnLoop({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.4, 2.6, 2.6, 3.2]);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={330}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2] },
          { at: beats[1].start, lines: [1, 2] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [0] },
        ]}
        underlines={[
          { line: 2, text: "runTools", color: colors.app, from: beats[0].start },
          { line: 3, text: "send", color: colors.app, from: beats[2].start },
        ]}
      />
      <LoopDiagram
        color={colors.app}
        chips={[progress(at(0), 0.2, 0.4), progress(at(1), 0.2, 0.4), progress(at(2), 0.2, 0.4)]}
        loopBack={progress(at(3), 0.2, 0.5)}
        frame={1}
        frameLabel="アプリが回す"
      />
    </Stage>
  );
}
