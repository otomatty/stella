// 文と動きの対応 (左にコード、右にフックと 2 つの予想)
// 0 「checkApproval は、Edit 用のフックとして登録されています。」コード 2〜5 行目を明るく。右に紫のフックの箱。
// 1 「このフックが、例外を投げて終わりました。」箱に赤の「例外」札。
// 2 「このとき、Edit は実行されるでしょうか。」青の「Edit は実行される」札。
// 3 「それとも、止まるでしょうか。」赤の「Edit は止まる」札と「?」。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { PANE, registered, violet } from "./lib/code-lines";
import { Chip, colors, HookBox, QuestionMark } from "./lib/parts";
import { Stage, progress, useBeats } from "./lib/shared";

export default function Predict({ beats }: MotionProps) {
  const at = useBeats(beats, [4.0, 2.8, 3.0, 2.6]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={registered}
        {...PANE}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1, 2, 3, 4] },
          { at: beats[1].start, lines: [3] },
        ]}
        underlines={[{ line: 3, text: "checkApproval", color: violet, from: beats[0].start }]}
      />
      <HookBox
        x={1450}
        y={300}
        name="checkApproval"
        amount={progress(at(0), 0.8, 0.4)}
        frame={progress(at(1), 0.2, 0.3)}
      />
      <Chip
        x={1450}
        y={460}
        text="例外"
        color={colors.deny}
        solid
        amount={progress(at(1), 0.4, 0.4)}
      />
      <Chip
        x={1450}
        y={650}
        text="Edit は実行される"
        color={colors.call}
        solid
        amount={progress(at(2), 0.4, 0.4)}
      />
      <Chip
        x={1450}
        y={810}
        text="Edit は止まる"
        color={colors.deny}
        solid
        amount={progress(at(3), 0.2, 0.4)}
      />
      <QuestionMark x={1790} y={760} amount={progress(at(3), 0.8, 0.4)} />
    </Stage>
  );
}
