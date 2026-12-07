// 文と動きの対応 (左にコード、右に図)
// 0 「いまのコードは、エラーの処理だけを用意しています。」4〜5 行目 (catch) を明るくし、error に赤の下線。右にエラーの処理の箱 (赤)。
// 1 「応答が届けば、そのまま画面に表示します。」3 行目を明るくする。右に利用者の画面の箱。
// 2 「ところが、応答できなかった場合も、エラーではなく普通の応答として届きます。」2 行目を明るくする。右上に届いた応答の札 (stop_reason: "refusal"・content: []) と、画面へ向かう矢印。
// 3 「中身は空なので、画面には何も表示されません。」3 行目を明るくし content に青の下線。札の content の行をピンクの枠で囲み、画面の箱は空 (点線)。
// 4 「エラーの処理は、一度も動きません。」4〜5 行目を明るくする。エラーの処理の箱が薄くなり、矢印は届かない。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Arrow, ErrorBox, ResponseSheet, ScreenBox } from "./lib/flow";
import { before, blue, PANE, red } from "./lib/code-lines";
import { colors } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function CatchOnly({ beats }: MotionProps) {
  const at = useBeats(beats, [2.2, 1.6, 3.6, 2.4, 2.2]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={before}
        {...PANE}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3, 4, 5] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [1] },
          { at: beats[3].start, lines: [2] },
          { at: beats[4].start, lines: [3, 4, 5] },
        ]}
        underlines={[
          { line: 3, text: "error", color: red, from: beats[0].start },
          { line: 2, text: "content", color: blue, from: beats[3].start },
        ]}
      />
      <ResponseSheet
        x={1470}
        y={330}
        amount={progress(at(2), 0, 0.5)}
        frame={progress(at(3), 0.2, 0.3)}
      />
      <ScreenBox
        x={1250}
        y={740}
        amount={progress(at(1), 0, 0.4)}
        empty={progress(at(3), 0.4, 0.3)}
      />
      <ErrorBox x={1700} y={740} amount={progress(at(0), 0, 0.4)} idle={progress(at(4), 0, 0.4)} />
      <Arrow
        from={{ x: 1420, y: 420 }}
        to={{ x: 1250, y: 605 }}
        color={colors.ink}
        draw={progress(at(2), 1.6, 0.6)}
      />
    </Stage>
  );
}
