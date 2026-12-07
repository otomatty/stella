// 文と動きの対応 (左にエージェント、右に編集の確認)
// 0 「編集の前に、フックが承認記録を読み、承認済みか確かめます。」青の「Edit」札、紫のフックの箱、承認記録の札。箱から記録へ矢印。
// 1 「ところが、承認記録を読めず、フックが例外を投げました。」矢印に ✕。赤の「例外」札。
// 2 「確かめられないときも、編集を止めたいと思います。」ピンクの「Edit を止める」札。
// 3 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { Arrow, Chip, colors, Cross, HookBox, QuestionMark, RecordCard, Robot } from "./lib/parts";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [4.2, 3.6, 3.4, 1.6]);
  return (
    <Stage>
      <Appear amount={progress(at(0), 0, 0.5)}>
        <Robot x={80} y={230} size={600} />
        <text x={380} y={830} textAnchor="middle" fontSize={36} fontWeight={600} fill={colors.hook}>
          注文サポートのエージェント
        </text>
      </Appear>
      <Chip
        x={1230}
        y={230}
        text="Edit"
        color={colors.call}
        solid
        mono
        amount={progress(at(0), 0.6, 0.4)}
      />
      <HookBox x={1230} y={470} name="checkApproval" amount={progress(at(0), 1.2, 0.4)} />
      <Arrow
        from={{ x: 1230, y: 290 }}
        to={{ x: 1230, y: 390 }}
        color={colors.call}
        draw={progress(at(0), 1.4, 0.4)}
      />
      <RecordCard x={1700} y={680} label="approvals.json" amount={progress(at(0), 2.2, 0.4)} />
      <Arrow
        from={{ x: 1400, y: 540 }}
        to={{ x: 1620, y: 600 }}
        color={colors.hook}
        draw={progress(at(0), 2.8, 0.5)}
      />
      <Cross x={1510} y={570} amount={progress(at(1), 0.8, 0.4)} size={16} />
      <Chip
        x={1230}
        y={700}
        text="例外"
        color={colors.deny}
        solid
        amount={progress(at(1), 1.4, 0.4)}
      />
      <Chip
        x={1230}
        y={860}
        text="Edit を止める"
        color={colors.accent}
        solid
        amount={progress(at(2), 0.4, 0.4)}
      />
      <QuestionMark x={780} y={500} amount={progress(at(3), 0, 0.4)} />
    </Stage>
  );
}
