// 文と動きの対応 (左にコード、右に判定の 6 段。4〜6 段目を話す)
// 0 「4 段目は、権限モードです。」4 段目を囲む。
// 1 「5 段目は、許可ルールです。」4 行目を明るくし allowedTools に青の下線。5 段目を囲む。
// 2 「最後の 6 段目が、canUseTool です。」5 行目を明るくする。6 段目を囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { blue, options, PANE } from "./lib/code-lines";
import { Ladder } from "./lib/parts";
import { Stage, progress, useBeats } from "./lib/shared";

export default function OrderBottom({ beats }: MotionProps) {
  const at = useBeats(beats, [2.2, 2.6, 2.8]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const ring = (i: number) => {
    if (i < 3) return 0;
    const on = progress(at(i - 3), 0.1, 0.3);
    const off = i + 1 <= 5 ? progress(at(i - 2), 0, 0.3) : 0;
    return on * (1 - off);
  };
  return (
    <Stage>
      <CodePane
        lines={options}
        {...PANE}
        time={time}
        lit={[
          { at: beats[0].start, lines: [] },
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [4] },
        ]}
        underlines={[{ line: 3, text: "allowedTools", color: blue, from: beats[1].start }]}
      />
      <Ladder rings={[0, 1, 2, 3, 4, 5].map(ring)} dims={[0.5, 0.5, 0.5, 0, 0, 0]} />
    </Stage>
  );
}
