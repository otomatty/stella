// 文と動きの対応 (左にロボット、右に機能の札 4 枚)
// 0 「注文サポートに、足したい機能が四つあります。」ロボットが出て、札が 4 枚順に出る。
// 1 「どの機能も、自分たちで作って保守することもできます。」4 枚の札を順に薄く強調はしない (見せるだけ)。
// 2 「ただ、動かす場所と直す人は、機能ごとに選べます。」
// 3 「機能ごとに、動かす場所と直す人を決めたいと思います。」札の外にピンクの破線の枠が出る。
// 4 「どう選べばよいでしょうか。」札の右上に ? が出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { FEATURES, FeatureCard } from "./lib/features";
import { Appear, colors, progress, Robot, Stage, useBeats } from "./lib/kit";

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Robot x={380} y={540} size={460} amount={progress(at(0), 0, 0.5)} />
      <Appear amount={progress(at(0), 0.2, 0.4)}>
        <text
          x={380}
          y={800}
          textAnchor="middle"
          fontSize={32}
          fontWeight={600}
          fill={colors.muted}
        >
          Claude
        </text>
      </Appear>
      {FEATURES.map((f, i) => (
        <FeatureCard
          key={f.lines[0]}
          index={i}
          amount={progress(at(0), 0.5 + i * 0.4, 0.4)}
          ask={progress(at(3), i * 0.12, 0.4)}
          mark={progress(at(4), i * 0.12, 0.4)}
        />
      ))}
    </Stage>
  );
}
