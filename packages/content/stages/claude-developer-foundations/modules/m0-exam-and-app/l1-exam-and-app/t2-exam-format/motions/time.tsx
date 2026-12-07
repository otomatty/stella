// 文と動きの対応 (時間の目安)
// 0 「本番は、120 分で 70 問を解きます。」「120 分」「70 問」の大きな札。下に 70 個の小さな丸の列。
// 1 「120 分を 70 問で割ると、1 問あたり約 100 秒です。」丸の 1 つに「約 100 秒」。
// 2 「練習では、約 100 秒を目安にします。」「約 100 秒」をピンクの枠で囲む。
// 3 「迷った 1 問に、時間を使いすぎないためです。」1 問の丸が大きく光り、そこから矢印で次の問題へ。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, Ring, Txt } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Time({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 4.6, 3.2, 3.6]);
  return (
    <Stage>
      <Chip
        x={620}
        y={230}
        text="120 分"
        font={72}
        color={colors.blue}
        solid
        amount={progress(at(0), 0, 0.4)}
      />
      <Chip
        x={1300}
        y={230}
        text="70 問"
        font={72}
        color={colors.violet}
        solid
        amount={progress(at(0), 0.5, 0.4)}
      />
      {Array.from({ length: 70 }, (_, i) => {
        const col = i % 14;
        const row = Math.floor(i / 14);
        const x = 360 + col * 90;
        const y = 480 + row * 90;
        const first = i === 0;
        const focus = first ? progress(at(1), 0.3, 0.3) : 0;
        return (
          // biome-ignore lint/suspicious/noArrayIndexKey: 固定の 70 個の丸で、並びは変わらない。
          <Appear key={i} x={x} y={y} amount={progress(at(0), 1 + i * 0.012, 0.3)}>
            <circle
              r={26 + focus * 8}
              fill={first && focus > 0 ? colors.accent : colors.violet}
              opacity={first ? 1 : 0.35 + 0.1 * (1 - progress(at(3), 0, 0.3))}
            />
          </Appear>
        );
      })}
      <Appear x={410} y={380} amount={progress(at(1), 0.4, 0.4)}>
        <Txt size={44} anchor="start" color={colors.accent}>
          1 問 ＝ 約 100 秒
        </Txt>
      </Appear>
      <Ring
        x={620}
        y={380}
        w={440}
        h={64}
        amount={progress(at(2), 0, 0.3) * (1 - progress(at(3), 0, 0.3))}
      />
    </Stage>
  );
}
