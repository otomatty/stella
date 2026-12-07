// 文と動きの対応 (左に応答のコード、右に応答の札とサーバー)
// 0 「Claude がツールを使うと、応答に mcp_tool_use が入ります。」1〜3 行目を明るくする。右上に mcp_tool_use の札。サーバーへの矢印。
// 1 「server_name で、どのサーバーのツールかが分かります。」2 行目を明るくし orders に紫の下線。サーバーの札に orders。
// 2 「サーバーの結果は、mcp_tool_result として返ります。」4〜6 行目を明るくする。右下に mcp_tool_result の札。サーバーからの矢印。
// 3 「ツールの結果は、content に入っています。」6 行目を明るくする。
// 4 「ここまで、MCP クライアントは書いていません。」左上寄りに「MCP クライアント」の点線の札と ✕。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { PANE, response, violet } from "./lib/code-lines";
import { Arrow, Box, Chip, colors, Mark } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Result({ beats }: MotionProps) {
  const at = useBeats(beats, [4.0, 3.4, 3.4, 2.4, 3.0]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={response}
        {...PANE}
        y={300}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [3, 4, 5] },
          { at: beats[3].start, lines: [5] },
          { at: beats[4].start, lines: [0, 1, 2, 3, 4, 5] },
        ]}
        underlines={[
          { line: 1, text: "orders", color: violet, from: beats[1].start, to: beats[2].start },
          { line: 5, text: "content", color: colors.app, from: beats[3].start, to: beats[4].start },
        ]}
      />
      <Chip
        x={1250}
        y={330}
        text="mcp_tool_use"
        mono
        color={colors.ink}
        font={30}
        amount={progress(at(0), 0, 0.5)}
      />
      <Box
        x={1700}
        y={540}
        w={300}
        h={140}
        color={colors.server}
        title="注文状況"
        sub={progress(at(1), 0.2, 0.4) > 0.5 ? "orders" : undefined}
        font={28}
        amount={progress(at(0), 0.6, 0.5)}
        frame={progress(at(1), 0.2, 0.3) * (1 - progress(at(2), 0, 0.2))}
      />
      <Arrow
        from={{ x: 1380, y: 360 }}
        to={{ x: 1580, y: 480 }}
        color={colors.ink}
        draw={progress(at(0), 1.6, 0.6)}
      />
      <Chip
        x={1250}
        y={750}
        text="mcp_tool_result"
        mono
        color={colors.ink}
        font={30}
        amount={progress(at(2), 0.6, 0.5)}
      />
      <Arrow
        from={{ x: 1580, y: 600 }}
        to={{ x: 1400, y: 705 }}
        color={colors.server}
        draw={progress(at(2), 0.2, 0.6)}
      />
      <Chip
        x={1250}
        y={170}
        text="MCP クライアント"
        color={colors.gray}
        dashed
        amount={progress(at(4), 0, 0.4)}
      />
      <Mark x={1070} y={170} kind="cross" size={26} amount={progress(at(4), 0.5, 0.3)} />
    </Stage>
  );
}
