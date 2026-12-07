// 文と動きの対応 (左にコード、右に決まりの札と応答)
// 0 「決まりを、リクエストの system に書きます。」2 行目を明るくし system に紫の下線。紫の札 (決まり)。
// 1 「自作アプリの運用者が、必要な決まりを選んで入れます。」2 行目を明るくし、札にピンクの枠。
// 2 「下書きの文は、user の発言に入れます。」4 行目を明るくし、青い札。
// 3 「実際に送った内容を見て、決まりが入っているか確かめます。」全行を明るくし、2 枚の札から応答へ矢印。
// 4 「先頭に注文番号が付いた連絡文が返ります。」応答の札に ○。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { OUT, PANE, RULE, withSystem } from "./lib/code-lines";
import { Arrow, Card, colors, Mark } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Move({ beats }: MotionProps) {
  const at = useBeats(beats);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={withSystem}
        {...PANE}
        y={300}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [0, 1, 2, 3, 4, 5] },
        ]}
        underlines={[{ line: 1, text: "system", color: colors.system, from: beats[0].start }]}
      />
      <Card
        x={1250}
        y={300}
        w={380}
        font={28}
        color={colors.system}
        label="system に入れる決まり"
        lines={RULE}
        amount={progress(at(0), 0.1, 0.4)}
        frame={progress(at(1), 0.1, 0.3)}
      />
      <Card
        x={1700}
        y={300}
        w={320}
        font={28}
        color={colors.user}
        label="user の発言"
        lines={["返品の連絡文の", "下書き"]}
        amount={progress(at(2), 0.1, 0.4)}
      />
      <Arrow
        from={{ x: 1250, y: 395 }}
        to={{ x: 1400, y: 690 }}
        color={colors.system}
        draw={progress(at(3), 0.1, 0.5)}
        width={8}
      />
      <Arrow
        from={{ x: 1700, y: 395 }}
        to={{ x: 1560, y: 690 }}
        color={colors.user}
        draw={progress(at(3), 0.1, 0.5)}
        width={8}
      />
      <Card
        x={1480}
        y={800}
        w={400}
        font={28}
        color={colors.ink}
        label="返ってきた連絡文"
        lines={OUT}
        amount={progress(at(4), 0, 0.4)}
      />
      <Mark x={1730} y={800} ok amount={progress(at(4), 0.3, 0.3)} size={26} />
    </Stage>
  );
}
