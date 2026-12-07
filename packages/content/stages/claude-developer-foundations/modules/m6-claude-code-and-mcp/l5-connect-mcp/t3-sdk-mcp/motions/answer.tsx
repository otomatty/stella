// 文と動きの対応 (左は問題のコード。5 行目を書き換える)
// 0 「答えは A です。」A に緑の○。
// 1 「ツールは、allowedTools で許可すると呼べます。」5 行目が allowedTools の行に書き換わり、明るくなる。
// 2 「B は、ほかの確認まで外すので、広すぎます。」B が薄くなり ✕。
// 3 「C は、頼んでも、許可がなければ呼べません。」C が薄くなり ✕。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Choices } from "./lib/choices";
import { choiceLines, PANE, short, shortAllow } from "./lib/code-lines";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.2, 3.4, 3.4, 3.4]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Stage>
      <CodePane
        lines={short}
        {...PANE}
        y={340}
        width={1000}
        time={frame / fps}
        swaps={[{ line: 4, to: shortAllow, at: beats[1].start + 0.3 }]}
        lit={[{ at: beats[1].start, lines: [4] }]}
      />
      <Choices
        lines={choiceLines}
        answer={progress(at(0))}
        rejects={[0, progress(at(2), 0.4, 0.3), progress(at(3), 0.4, 0.3)]}
      />
    </Stage>
  );
}
