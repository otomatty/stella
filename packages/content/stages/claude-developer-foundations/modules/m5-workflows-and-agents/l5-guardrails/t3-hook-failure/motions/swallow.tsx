// 文と動きの対応 (左にコード、右に 4 つの札)
// 0 「フックの中で例外を受け止め、空の結果を返す書き方もあります。」コード 3 行目を明るくし、「catch で受け止める」札。
// 1 「空の結果は、判断なしという返事です。」札「{} を返す」。
// 2 「この場合、フックは失敗していないので、block は働きません。」札「失敗ではない」「onFailure は働かない」。
// 3 「遮断したいなら、例外はそのまま外へ投げます。」コード 2 行目を明るくし、緑の「例外はそのまま投げる」札。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { PANE, red, swallowed } from "./lib/code-lines";
import { Arrow, Chip, colors } from "./lib/parts";
import { Stage, progress, useBeats } from "./lib/shared";

export default function Swallow({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 2.8, 4.0, 3.2]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const dim = progress(at(3), 0, 0.4) * 0.6;
  return (
    <Stage>
      <CodePane
        lines={swallowed}
        {...PANE}
        y={380}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2] },
          { at: beats[3].start, lines: [1] },
        ]}
        underlines={[{ line: 2, text: "{}", color: red, from: beats[1].start }]}
      />
      <Chip
        x={1470}
        y={240}
        text="catch で受け止める"
        color={colors.hook}
        solid
        amount={progress(at(0), 0.8, 0.4)}
        opacity={1 - dim}
      />
      <Arrow
        from={{ x: 1470, y: 290 }}
        to={{ x: 1470, y: 350 }}
        color={colors.ink}
        width={5}
        draw={progress(at(1), 0.1, 0.3)}
      />
      <Chip
        x={1470}
        y={400}
        text="{} を返す"
        color={colors.call}
        solid
        mono
        amount={progress(at(1), 0.2, 0.4)}
        opacity={1 - dim}
      />
      <Arrow
        from={{ x: 1470, y: 450 }}
        to={{ x: 1470, y: 510 }}
        color={colors.ink}
        width={5}
        draw={progress(at(2), 0.1, 0.3)}
      />
      <Chip
        x={1470}
        y={560}
        text="失敗ではない"
        color={colors.gray}
        font={30}
        amount={progress(at(2), 0.2, 0.4)}
        opacity={1 - dim}
      />
      <Arrow
        from={{ x: 1470, y: 610 }}
        to={{ x: 1470, y: 670 }}
        color={colors.ink}
        width={5}
        draw={progress(at(2), 1.4, 0.3)}
      />
      <Chip
        x={1470}
        y={720}
        text="onFailure は働かない"
        color={colors.deny}
        solid
        font={30}
        amount={progress(at(2), 1.5, 0.4)}
        opacity={1 - dim}
      />
      <Chip
        x={1470}
        y={880}
        text="例外はそのまま投げる"
        color={colors.ok}
        solid
        font={30}
        amount={progress(at(3), 0.6, 0.4)}
      />
    </Stage>
  );
}
