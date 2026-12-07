// 文と動きの対応 (左にエージェント、右に注文の記録)
// 0 「注文サポートのエージェントが、注文の記録を調べています。」ロボットと orders.json が出て、青の「Read」札が記録へ向かう。
// 1 「調べるだけの仕事で、記録は書き換えません。」記録の札に「読むだけ」の印。
// 2 「調べている間は、書き換えの操作を必ず止めたいと思います。」「Write」「Edit」の札が出て、✕ が付く。
// 3 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, colors, Cross, QuestionMark, RecordCard, Robot } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 2.6, 4.2, 1.6]);
  return (
    <Stage>
      <Appear x={0} y={0} amount={progress(at(0), 0, 0.5)}>
        <Robot x={120} y={180} size={640} />
        <text x={440} y={800} textAnchor="middle" fontSize={36} fontWeight={600} fill={colors.hook}>
          注文サポートのエージェント
        </text>
      </Appear>
      <RecordCard x={1560} y={470} amount={progress(at(0), 0.4, 0.5)} />
      <Chip
        x={1010}
        y={330}
        text="Read"
        color={colors.call}
        solid
        mono
        amount={progress(at(0), 1.2, 0.4)}
      />
      <Arrow
        from={{ x: 1130, y: 380 }}
        to={{ x: 1400, y: 440 }}
        color={colors.call}
        draw={progress(at(0), 1.8, 0.6)}
      />
      <Chip
        x={1560}
        y={660}
        text="読むだけ"
        color={colors.ok}
        solid
        amount={progress(at(1), 0.3, 0.4)}
      />
      <Chip
        x={1010}
        y={560}
        text="Write"
        color={colors.deny}
        mono
        amount={progress(at(2), 0.2, 0.4)}
      />
      <Chip
        x={1010}
        y={700}
        text="Edit"
        color={colors.deny}
        mono
        amount={progress(at(2), 0.6, 0.4)}
      />
      <Cross x={1160} y={560} amount={progress(at(2), 1.2, 0.4)} size={16} />
      <Cross x={1160} y={700} amount={progress(at(2), 1.5, 0.4)} size={16} />
      <QuestionMark x={760} y={500} amount={progress(at(3), 0, 0.4)} />
    </Stage>
  );
}
