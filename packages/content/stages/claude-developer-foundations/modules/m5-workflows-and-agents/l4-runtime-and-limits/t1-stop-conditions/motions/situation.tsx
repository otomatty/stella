// 文と動きの対応 (左にエージェント、右にターンの列と費用の棒)
// 0 「注文サポートのエージェントが、返品の問い合わせを集計しています。」ロボットが出て、ターンの札が 1〜4、費用の棒が少し伸びる。
// 1 「集計は、ツールを使いながら、何ターンも続けて動きます。」ターンが 9 まで、棒がさらに伸びる。
// 2 「上限を決めなければ、動きはいつまでも止まりません。」ターンが 12 まで、棒が右端近くまで伸びる。
// 3 「そこで、回数と費用に上限を付けて、止めたいと思います。」赤い線が出て、線より先の札が薄くなり、棒が線で止まる。
// 4 「どうすればよいでしょうか。」ピンクの「?」。
import { interpolate } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { SpendBar, TurnRow } from "./lib/gauges";
import { QuestionMark, Robot, colors } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [4.2, 3.8, 3.6, 4.2, 1.8]);
  const count =
    4 * progress(at(0), 0.6, 3) + 5 * progress(at(1), 0.2, 3.2) + 3 * progress(at(2), 0.2, 3);
  const fill =
    0.2 * progress(at(0), 0.6, 3) +
    0.35 * progress(at(1), 0.2, 3.2) +
    0.4 * progress(at(2), 0.2, 3);
  const stop = progress(at(3), 0.9, 0.9);
  const to = interpolate(stop, [0, 1], [fill, 0.5]);
  return (
    <Stage>
      <Robot x={40} y={220} size={780} amount={progress(at(0), 0, 0.5)} />
      <g opacity={progress(at(0), 0, 0.5)}>
        <TurnRow
          x={880}
          y={400}
          total={12}
          count={count}
          limit={10}
          limitAmount={progress(at(3), 0.3, 0.5)}
          label="ターン"
        />
        <SpendBar
          x={880}
          y={690}
          width={832}
          segs={[{ from: 0, to, color: colors.budget }]}
          limit={0.5}
          limitAmount={progress(at(3), 0.3, 0.5)}
          limitLabel="ここで止める"
        />
      </g>
      <QuestionMark x={780} y={420} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
