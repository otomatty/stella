// 文と動きの対応 (左にコード、右に判定の 6 段と呼び出しの札)
// 0 「削除の呼び出しは、1 段目のフックに届きます。」札「rm」が 1 段目に。コード 2 行目を明るく。
// 1 「フックは許可を返します。許可でも、次の段に進みます。」1 段目に緑の「許可」。札が 2 段目へ進む。
// 2 「2 段目の拒否ルールが、この削除に一致します。」コード 3 行目を明るくし、2 段目に赤の「一致」。
// 3 「ここで拒否が決まり、残りの段は調べません。」2 段目に ✕ の「拒否」、3〜6 段目が薄くなる。
// 4 「canUseTool も、呼ばれません。」6 段目に「呼ばれない」。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { options, PANE, red } from "./lib/code-lines";
import { colors, Ladder, Token } from "./lib/parts";
import { Stage, progress, useBeats } from "./lib/shared";

export default function TraceDeny({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 4.2, 3.4, 3.4, 2.0]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const row = progress(at(1), 2.4, 0.8);
  const dim = progress(at(3), 1.2, 0.4);
  return (
    <Stage>
      <CodePane
        lines={options}
        {...PANE}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [2] },
          { at: beats[4].start, lines: [4] },
        ]}
        underlines={[{ line: 2, text: "Bash(rm *)", color: red, from: beats[2].start }]}
      />
      <Ladder
        rings={[
          progress(at(0), 0.6, 0.3) * (1 - progress(at(1), 2.2, 0.3)),
          progress(at(2), 0.4, 0.3) * (1 - progress(at(3), 0, 0.3)),
          0,
          0,
          0,
          progress(at(4), 0.2, 0.3),
        ]}
        dims={[0, 0, dim, dim, dim, dim]}
        tags={[
          { text: "許可", color: colors.ok, amount: progress(at(1), 0.3, 0.4) },
          {
            text: at(3) > 0.2 ? "拒否" : "一致",
            color: colors.deny,
            amount: progress(at(2), 0.8, 0.4),
          },
          undefined,
          undefined,
          undefined,
          { text: "呼ばれない", color: colors.deny, amount: progress(at(4), 0.4, 0.4) },
        ]}
      />
      <Token row={row} text="rm" amount={progress(at(0), 0, 0.4)} />
    </Stage>
  );
}
