// 文と動きの対応 (左にループのコード、右に照会の記録)。コードは同じ枠の中で書き換える。
// 0 「止まる条件は、結果を受け取った直後に足します。」3 行目 (空行) を if の行に書き換える。右に 1・2 回目の行。
// 1 「同じ入力で is_error が二回続いたら、打ち切ります。」3 行目の sameErrorTwice に赤い下線。1・2 回目の行をピンクの枠で囲む。
// 2 「そして、利用者に品番の確認を頼みます。」3 行目の askUser に青い下線。2 回目の行から右の青い箱へ矢印。
// 3 「照会は、二回で止まりました。」3 行目。3 回目の薄い行に赤い ✕。
import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { AskUserBox, AttemptRow, AX, AW, AY, Right } from "./lib/attempts";
import { failing, PANE, stopLine } from "./lib/code-lines";
import { colors, Cross, Frame } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Exit({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.8, 3.2, 2.2]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={failing}
        {...PANE}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [2] },
        ]}
        swaps={[{ line: 2, to: stopLine, at: beats[0].start + 0.3 }]}
        underlines={[
          { line: 2, text: "sameErrorTwice", color: colors.error, from: beats[1].start },
          { line: 2, text: "askUser", color: colors.a, from: beats[2].start },
        ]}
      />
      <AttemptRow n={1} y={AY[0]} amount={progress(at(0), 0.6, 0.4)} />
      <AttemptRow n={2} y={AY[1]} amount={progress(at(0), 1.2, 0.4)} />
      <Frame
        x={AX - AW / 2 - 16}
        y={AY[0] - 62}
        width={AW + 32}
        height={AY[1] - AY[0] + 124}
        amount={progress(at(1), 0.8, 0.3) * (1 - progress(at(2), 0, 0.3))}
      />
      <Right
        x1={AX + AW / 2 + 8}
        x2={1640}
        y={AY[1]}
        amount={progress(at(2), 0.5, 0.4)}
        color={colors.a}
      />
      <AskUserBox x={1760} y={AY[1]} amount={progress(at(2), 0.3, 0.4)} />
      <AttemptRow n={3} y={AY[2]} amount={progress(at(3), 0, 0.4)} ghost />
      <Cross x={AX + AW / 2 + 50} y={AY[2]} amount={progress(at(3), 0.4, 0.3)} size={30} />
    </Stage>
  );
}
