// 文と動きの対応 (左は問題のコード。tools の 2 行を書き換える)
// 0 「答えは A です。」A に緑の○。3〜4 行目が mcp_toolset の行に書き換わる。
// 1 「mcp_servers に書いたサーバーは、...」1〜4 行目を明るくし orders に紫の下線 (2 か所)。
// 2 「B は、説明を貼っても、...」B が薄くなり ✕。
// 3 「C は、MCP クライアントを...」C が薄くなり ✕。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Choices } from "./lib/choices";
import { choiceLines, fixed, missing, PANE, violet } from "./lib/code-lines";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.2, 4.2, 3.6, 3.4]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Stage>
      <CodePane
        lines={missing}
        {...PANE}
        y={300}
        width={1000}
        time={frame / fps}
        swaps={[
          { line: 2, to: fixed[2], at: beats[0].start + 0.3 },
          { line: 3, to: fixed[3], at: beats[0].start + 0.3 },
        ]}
        lit={[{ at: beats[1].start, lines: [0, 1, 2, 3] }]}
        underlines={[
          { line: 0, text: "orders", color: violet, from: beats[1].start, to: beats[2].start },
          { line: 3, text: "orders", color: violet, from: beats[1].start, to: beats[2].start },
        ]}
      />
      <Choices
        lines={choiceLines}
        answer={progress(at(0))}
        rejects={[0, progress(at(2), 0.4, 0.3), progress(at(3), 0.4, 0.3)]}
      />
    </Stage>
  );
}
