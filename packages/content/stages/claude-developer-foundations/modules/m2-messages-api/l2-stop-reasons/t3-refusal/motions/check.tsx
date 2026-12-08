// 文と動きの対応 (左にコード、右に図)
// 0 「先に、応答の stop_reason を確かめます。」3 行目を明るくし stop_reason に紫の下線。右上に応答の札、stop_reason の行をピンクの枠で囲む。
// (用語「拒否」の文は共通処理が重ねて出すので、この部品の beats には入らない。札のピンクの枠を残す。以降の番号は beats の添字)
// 1 「拒否なら、利用者に伝える処理へ進みます。」4 行目を明るくする。札から左の「利用者の画面 (お答えできません)」へ矢印。
// 2 「それ以外の応答は、これまでどおり表示します。」6 行目を明るくする。札から中央の「利用者の画面 (回答を表示)」へ矢印。
// 3 「エラーの処理は、これまでどおり残します。」7〜8 行目を明るくし、右の「エラーの処理」の箱を出す (矢印は無い)。
// 4 「最初の問い合わせは、拒否として利用者に伝わります。」3〜4 行目を明るくし、左の画面の箱をピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { after, PANE, violet } from "./lib/code-lines";
import { Arrow, ErrorBox, ResponseSheet, ScreenBox } from "./lib/flow";
import { colors } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

const S = 0.78;
export default function Check({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 2.4, 2.4, 2.4, 2.4]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={after}
        {...PANE}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2] },
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [5] },
          { at: beats[3].start, lines: [6, 7] },
          { at: beats[4].start, lines: [2, 3] },
        ]}
        underlines={[{ line: 2, text: "stop_reason", color: violet, from: beats[0].start }]}
      />
      <ResponseSheet
        x={1450}
        y={290}
        content={0}
        amount={progress(at(0), 0, 0.4)}
        frame={progress(at(0), 0.4, 0.3)}
        frameRow="reason"
      />
      <ScreenBox
        x={1160}
        y={740}
        s={S}
        amount={progress(at(1), 0, 0.4)}
        text="お答えできません"
        frame={progress(at(4), 0.2, 0.3)}
      />
      <ScreenBox x={1450} y={740} s={S} amount={progress(at(2), 0, 0.4)} text="回答を表示" />
      <ErrorBox x={1740} y={740} s={S} amount={progress(at(3), 0, 0.4)} />
      <Arrow
        from={{ x: 1380, y: 380 }}
        to={{ x: 1160, y: 628 }}
        color={violet}
        draw={progress(at(1), 0.4, 0.5)}
      />
      <Arrow
        from={{ x: 1450, y: 380 }}
        to={{ x: 1450, y: 628 }}
        color={colors.ink}
        draw={progress(at(2), 0.4, 0.5)}
        width={5}
      />
    </Stage>
  );
}
