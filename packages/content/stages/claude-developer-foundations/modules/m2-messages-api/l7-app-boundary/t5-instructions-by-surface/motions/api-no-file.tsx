// 文と動きの対応 (左にコード、右に自作アプリのリクエストと CLAUDE.md)
// 0 「自作アプリのリクエストには、messages だけがあります。」2〜4 行目を明るくし、青い札 (リクエスト) と Claude への矢印。
// 1 「CLAUDE.md は、リポジトリに置かれたままです。」紫の点線の札 (CLAUDE.md)。矢印は無い。
// 2 「このファイルを読むのは、Claude Code です。」札の下に「Claude Code が読む」の札。
// 3 「自作アプリの呼び出しには、決まりが届きません。」リクエストの矢印の先の応答の札に ✕。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { noSystem, PANE, RULE } from "./lib/code-lines";
import { Arrow, Card, Chip, colors, Mark } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function ApiNoFile({ beats }: MotionProps) {
  const at = useBeats(beats);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={noSystem}
        {...PANE}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1, 2, 3] },
          { at: beats[1].start, lines: [0, 1, 2, 3, 4] },
        ]}
        underlines={[{ line: 1, text: "messages", color: colors.user, from: beats[0].start }]}
      />
      <Card
        x={1250}
        y={300}
        w={360}
        font={28}
        color={colors.user}
        label="アプリのリクエスト"
        lines={["messages: user", "返品の連絡文の下書き"]}
        amount={progress(at(0), 0.1, 0.4)}
      />
      <Arrow
        from={{ x: 1250, y: 395 }}
        to={{ x: 1250, y: 700 }}
        color={colors.user}
        draw={progress(at(0), 0.4, 0.5)}
        width={8}
      />
      <Card
        x={1250}
        y={800}
        w={360}
        font={28}
        color={colors.ink}
        label="返ってきた連絡文"
        lines={["返品の件です"]}
        amount={progress(at(3), 0, 0.4)}
      />
      <Mark x={1480} y={800} ok={false} amount={progress(at(3), 0.3, 0.3)} size={26} />
      <Card
        x={1700}
        y={300}
        w={340}
        font={28}
        color={colors.system}
        label="CLAUDE.md"
        lines={RULE}
        dashed
        amount={progress(at(1), 0.1, 0.4)}
      />
      <Chip
        x={1700}
        y={500}
        text="Claude Code が読む"
        color={colors.system}
        font={26}
        amount={progress(at(2), 0, 0.4)}
      />
    </Stage>
  );
}
