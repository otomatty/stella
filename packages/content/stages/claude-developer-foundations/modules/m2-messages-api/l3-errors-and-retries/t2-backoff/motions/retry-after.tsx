// 文と動きの対応 (左にコード、右に図。コードの枠は [24,330,976,191]、1 行 45px)
// motion の beats は、用語の幕 (term) の文を数えない。
// 0 「応答に、retry-after というヘッダーが付くことがあります。」コードの 2 行を明るくする。右に「失敗」の点と時間の線が出る。
// (用語の幕 「retry-after は、送り直すまでに待つ秒数です。」)
// 1 「この例では、10 秒です。」retry-after: 10 の 10 に紫の下線。線の上に 10 秒の紫の帯。
// 2 「秒数があるときは、その秒数だけ待ってから送り直します。」帯の終わりに緑の○と「送り直す」。
// 3 「それより早く送り直すと、失敗することがあります。」帯の途中に赤の✕と「早すぎる」。
//
// 文末の主な矩形 [x, y, 幅, 高さ]: 線 y=520 (x=1100..1800、1 秒 70px)。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Label, Mark, Pill } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = ["status: 429", "retry-after: 10"];
const X0 = 1100;

export default function RetryAfter({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.0, 2.0, 3.4, 3.2]);
  const bar = progress(at(1), 0.2, 1.0);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={330}
        width={800}
        time={time}
        fontSize={40}
        lit={[
          { at: beats[0].start, lines: [0, 1] },
          { at: beats[1].start, lines: [1] },
        ]}
        underlines={[{ line: 1, text: "10", color: colors.violet, from: beats[1].start }]}
      />
      <Appear amount={progress(at(0), 0.4, 0.5)}>
        <line x1={X0} y1={520} x2={X0 + 760} y2={520} stroke={colors.gray} strokeWidth={6} />
        <circle cx={X0} cy={520} r={20} fill={colors.ink} />
        <Label x={X0} y={600} text="失敗" size={30} />
      </Appear>
      <rect x={X0} y={496} width={700 * bar} height={48} rx={10} fill={colors.violet} />
      <Label x={X0 + 350} y={485} text="10 秒" size={32} color={colors.violet} opacity={bar} />
      <Mark x={X0 + 700} y={520} kind="ok" amount={progress(at(2), 0.2, 0.4)} size={26} />
      <Label x={X0 + 700} y={600} text="送り直す" size={30} opacity={progress(at(2), 0.3, 0.4)} />
      <Mark x={X0 + 210} y={520} kind="ng" amount={progress(at(3), 0.2, 0.4)} size={26} />
      <Pill x={X0 + 210} y={440} text="早すぎる" font={30} amount={progress(at(3), 0.3, 0.4)} />
    </Stage>
  );
}
