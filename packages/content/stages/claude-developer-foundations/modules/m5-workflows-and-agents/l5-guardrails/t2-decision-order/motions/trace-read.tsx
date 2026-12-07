// 文と動きの対応 (左にコード、右に判定の 6 段と呼び出しの札)
// 0 「次は、Read の呼び出しです。」札「Read」が 1 段目の横に出る。
// 1 「フックも拒否ルールも、この呼び出しには何も言いません。」札が 1〜4 段目を順に下りる。
// 2 「5 段目で、allowedTools の Read に一致します。」コード 4 行目を明るくし allowedTools に青の下線。5 段目に緑の「承認」。
// 3 「ここで承認されるので、canUseTool には届きません。」6 段目が薄くなり「届かない」。
// 4 「すべての呼び出しを検査したいなら、1 段目に置きます。」コード 2 行目を明るく。1 段目をピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { blue, options, PANE } from "./lib/code-lines";
import { colors, Ladder, Token } from "./lib/parts";
import { Stage, progress, useBeats } from "./lib/shared";

export default function TraceRead({ beats }: MotionProps) {
  const at = useBeats(beats, [2.0, 3.6, 3.4, 3.6, 3.8]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const row = progress(at(1), 0.4, 2.0) * 4;
  return (
    <Stage>
      <CodePane
        lines={options}
        {...PANE}
        time={time}
        lit={[
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [3, 4] },
          { at: beats[4].start, lines: [1] },
        ]}
        underlines={[{ line: 3, text: "allowedTools", color: blue, from: beats[2].start }]}
      />
      <Ladder
        rings={[
          progress(at(4), 0.4, 0.3),
          0,
          0,
          0,
          progress(at(2), 0.4, 0.3) * (1 - progress(at(3), 0, 0.3)),
          0,
        ]}
        dims={[0, 0, 0, 0, 0, progress(at(3), 0.6, 0.4)]}
        tags={[
          undefined,
          undefined,
          undefined,
          undefined,
          { text: "承認", color: colors.ok, amount: progress(at(2), 0.8, 0.4) },
          { text: "届かない", color: colors.deny, amount: progress(at(3), 1.0, 0.4) },
        ]}
      />
      <Token row={row} text="Read" amount={progress(at(0), 0.2, 0.4)} />
    </Stage>
  );
}
