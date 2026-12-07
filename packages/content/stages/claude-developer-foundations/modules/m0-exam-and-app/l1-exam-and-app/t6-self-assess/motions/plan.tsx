// 文と動きの対応 (配点と時間)
// 0 「次に、分野の配点を見ます。」2 つの分野の棒が出る。
// 1 「統合のレジリエンスは、配点 20% の分野にあります。」上の棒に「あいまい」の札。下の棒に「知らない」の札。
// 2 「ここを先に練習して、時間を配ります。」上の棒をピンクの枠で囲む。
// 3 「応答が届かない場面なら、実行の記録を読み、止まった所を説明します。」枠の下に練習の札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { LEVELS } from "./lib/levels";
import { Card, Chip, colors, Ring, Txt } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const BARS = [
  { name: "アプリケーションと統合", pct: 20, y: 330 },
  { name: "評価、テスト、デバッグ", pct: 10, y: 520 },
];

export default function Plan({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 4.4, 3.4, 5.6]);
  return (
    <Stage>
      {BARS.map((b, i) => (
        <Appear key={b.name} x={0} y={0} amount={progress(at(0), i * 0.4, 0.5)}>
          <Txt x={200} y={b.y - 40} size={42} anchor="start">
            {b.name}
          </Txt>
          <rect
            x={200}
            y={b.y - 10}
            width={b.pct * 36}
            height={64}
            rx={12}
            fill={colors.violet}
            opacity={0.6}
          />
          <Txt x={200 + b.pct * 36 + 20} y={b.y + 40} size={42} anchor="start">
            {b.pct}%
          </Txt>
        </Appear>
      ))}
      <Chip
        x={1330}
        y={BARS[0].y + 22}
        text={LEVELS.vague.label}
        font={44}
        color={LEVELS.vague.color}
        solid
        amount={progress(at(1), 0.2, 0.4)}
      />
      <Chip
        x={1330}
        y={BARS[1].y + 22}
        text={LEVELS.none.label}
        font={44}
        color={LEVELS.none.color}
        solid
        amount={progress(at(1), 1.6, 0.4)}
      />
      <Ring x={880} y={BARS[0].y + 8} w={1500} h={170} amount={progress(at(2), 0, 0.3)} />
      <Card x={960} y={790} w={1400} h={130} amount={progress(at(3), 0, 0.5)} color={colors.accent}>
        <Txt y={16} size={44}>
          実行の記録を読み、止まった所を説明する
        </Txt>
      </Card>
    </Stage>
  );
}
