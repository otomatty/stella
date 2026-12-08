// 文と動きの対応 (左にコード、右に履歴の枠)
// 0 「保存してある履歴を取り出して、配列 history に入れます。」1 行目を明るくし、枠に 2 件の札。
// 1 「新しい依頼は、user の発言として、配列の末尾に足します。」2 行目を明るくし、青い札が末尾に付く。
// (用語「追記」の文は共通処理が重ねて出す)
// 2 「足した履歴は、そのまま messages として送ります。」3〜5 行目を明るくし、枠にピンクの枠。
// 3 「返ってきた応答も、assistant の発言として末尾に足します。」6〜8 行目を明るくし、黒い札が末尾に付く。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { append, PANE } from "./lib/code-lines";
import { A1, A2, MsgCard, Shelf, U1, U2 } from "./lib/history";
import { colors } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function AppendCode({ beats }: MotionProps) {
  const at = useBeats(beats);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={append}
        {...PANE}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [2, 3, 4] },
          { at: beats[3].start, lines: [5, 6, 7] },
        ]}
        underlines={[
          { line: 1, text: "push", color: colors.user, from: beats[1].start },
          { line: 3, text: "messages", color: colors.accent, from: beats[2].start },
        ]}
      />
      <Shelf
        x={1470}
        y={500}
        w={800}
        h={640}
        label="U17 の履歴"
        frame={progress(at(2), 0.3, 0.3)}
      />
      <MsgCard msg={U1} x={1470} y={400} w={720} amount={progress(at(0), 0, 0.4)} />
      <MsgCard msg={A1} x={1470} y={510} w={720} amount={progress(at(0), 0.3, 0.4)} />
      <MsgCard msg={U2} x={1470} y={620} w={720} amount={progress(at(1), 0, 0.4)} />
      <MsgCard msg={A2} x={1470} y={730} w={720} amount={progress(at(3), 0, 0.4)} />
    </Stage>
  );
}
