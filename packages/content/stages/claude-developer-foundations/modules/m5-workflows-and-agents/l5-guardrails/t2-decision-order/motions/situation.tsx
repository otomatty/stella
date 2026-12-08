// 文と動きの対応 (左にエージェント、右に呼び出しとその判定)
// 0 「注文サポートのエージェントが、古い書き出しファイルを消そうとしています。」ロボットと、青い「rm exports/old.csv」の札。
// 1 「フックは、この削除を許可しました。」紫の「フック 許可」札と矢印。
// 2 「ところが、チームの設定には、削除を拒否するルールがあります。」赤の「拒否ルール」札。
// 3 「この呼び出しが通るのか止まるのか、判定をたどって確かめたいと思います。」3 枚の札をピンクの枠で囲む。
// 4 「どこで決まるでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { Arrow, Chip, colors, QuestionMark, Robot } from "./lib/parts";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [4.0, 2.6, 3.8, 4.2, 1.6]);
  return (
    <Stage>
      <Appear amount={progress(at(0), 0, 0.5)}>
        <Robot x={100} y={230} size={620} />
        <text x={410} y={830} textAnchor="middle" fontSize={36} fontWeight={600} fill={colors.hook}>
          注文サポートのエージェント
        </text>
      </Appear>
      <Chip
        x={1260}
        y={280}
        text="rm exports/old.csv"
        color={colors.call}
        solid
        mono
        font={32}
        amount={progress(at(0), 1.4, 0.4)}
      />
      <Arrow
        from={{ x: 800, y: 480 }}
        to={{ x: 1000, y: 300 }}
        color={colors.call}
        draw={progress(at(0), 2.2, 0.6)}
      />
      <Chip
        x={1260}
        y={480}
        text="フック 許可"
        color={colors.hook}
        solid
        amount={progress(at(1), 0.2, 0.4)}
      />
      <Chip
        x={1260}
        y={680}
        text="拒否ルール"
        color={colors.deny}
        solid
        amount={progress(at(2), 0.4, 0.4)}
      />
      <rect
        x={940}
        y={170}
        width={640}
        height={620}
        rx={30}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={progress(at(3), 0.8, 0.3) * (1 - progress(at(4), 0, 0.3))}
      />
      <QuestionMark x={1730} y={540} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
