// 文と動きの対応 (左にコード、右に判定の 6 段。1〜3 段目を話す)
// 0 「判定は、決まった順に、上から進みます。」6 段が上から順に出る。
// 1 「1 段目は、フックです。」コード 2 行目を明るく。1 段目をピンクの枠で囲む。
// 2 「2 段目は、拒否ルールです。」3 行目を明るくし disallowedTools に赤の下線。2 段目を囲む。
// 3 「3 段目は、確認ルールです。」3 段目を囲む (コードに対応する行は無い)。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { optionsTop, PANE, red } from "./lib/code-lines";
import { Ladder } from "./lib/parts";
import { Stage, progress, useBeats } from "./lib/shared";

export default function OrderTop({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 2.2, 2.8, 2.6]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const ring = (i: number) => {
    if (i > 2) return 0;
    const on = progress(at(i + 1), 0.1, 0.3);
    const off = i + 2 <= 3 ? progress(at(i + 2), 0, 0.3) : 0;
    return on * (1 - off);
  };
  return (
    <Stage>
      <CodePane
        lines={optionsTop}
        {...PANE}
        time={time}
        lit={[
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [] },
        ]}
        underlines={[{ line: 2, text: "disallowedTools", color: red, from: beats[2].start }]}
      />
      <Ladder
        amounts={[0, 1, 2, 3, 4, 5].map((i) => (i < 3 ? progress(at(0), 0.3 + i * 0.35, 0.4) : 0))}
        rings={[0, 1, 2, 3, 4, 5].map(ring)}
      />
    </Stage>
  );
}
