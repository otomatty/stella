// 文と動きの対応 (左にコード、右にエージェント・ツールの札・サーバー)
// 0 「まず、mcpServers にサーバーを足します。」2〜5 行目を明るくし mcpServers に紫の下線。右下にサーバーの札、ツールの札 (点線)、間に矢印。
// 1 「エージェントには、サーバーのツールが見えています。」右上にエージェントの札。ツールの札へ細い点線の矢印。
// 2 「ところが、エージェントは、ツールを一度も呼べません。」6 行目を明るくする。点線の矢印に赤い ✕。
// 3 「MCP のツールは、許可するまで使えないからです。」6 行目を明るくする。ツールの札に鍵が付き、ピンクの枠。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { options, PANE, violet } from "./lib/code-lines";
import { Arrow, Box, colors, Mark, ToolChip } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

const X = 1470;
export default function Fail({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 3.6, 3.6, 3.6]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Stage>
      <CodePane
        lines={options}
        {...PANE}
        time={frame / fps}
        lit={[
          { at: beats[0].start, lines: [1, 2, 3, 4] },
          { at: beats[1].start, lines: [1, 2, 3, 4] },
          { at: beats[2].start, lines: [5] },
        ]}
        underlines={[
          { line: 1, text: "mcpServers", color: violet, from: beats[0].start, to: beats[1].start },
        ]}
      />
      <Box
        x={X}
        y={250}
        w={480}
        h={120}
        color={colors.app}
        title="エージェント"
        amount={progress(at(1), 0, 0.5)}
      />
      <ToolChip
        x={X}
        y={550}
        parts={[{ text: "注文を調べるツール" }]}
        font={30}
        dashed
        amount={progress(at(0), 0.8, 0.5)}
        locked={progress(at(3), 0, 0.4)}
        frame={progress(at(3), 0, 0.4)}
      />
      <Box
        x={X}
        y={830}
        w={480}
        h={130}
        color={colors.server}
        title="注文状況サーバー"
        sub="orders"
        amount={progress(at(0), 0, 0.5)}
      />
      <Arrow
        from={{ x: X, y: 765 }}
        to={{ x: X, y: 630 }}
        color={colors.server}
        draw={progress(at(0), 1.4, 0.6)}
      />
      <Arrow
        from={{ x: X, y: 310 }}
        to={{ x: X, y: 470 }}
        color={colors.gray}
        dashed
        draw={progress(at(1), 1.2, 0.7)}
      />
      <Mark x={X + 60} y={390} kind="cross" size={26} amount={progress(at(2), 0.6, 0.3)} />
    </Stage>
  );
}
