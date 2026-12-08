// 文と動きの対応 (左に利用者、右に取り出した値と返品の受付)
// 0 「注文サポートは、返品の問い合わせから、注文番号と個数を取り出します。」青い問い合わせが出て、取り出した値の札が出る。
// 1 「構造化出力なので、形は毎回スキーマに合っています。」取り出した値の札に緑の「スキーマに合う」。
// 2 「その値を、決まりに合うものだけ、返品の受付に渡したいと思います。」受付の点線の札が出て、矢印が伸びる。
// 3 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Customer } from "./lib/customer";
import {
  Appear,
  Arrow,
  Card,
  Chip,
  QuestionMark,
  Stage,
  colors,
  progress,
  useBeats,
} from "./lib/kit";

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats, [4, 3.2, 4, 1.6]);
  return (
    <Stage>
      <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-480 -480)">
          <Customer ask={progress(at(0), 0.3, 0.4)} />
        </g>
      </Appear>
      <Card
        x={1290}
        y={280}
        w={760}
        h={150}
        title="取り出した値"
        border={colors.user}
        amount={progress(at(0), 1.2, 0.4)}
        rows={[
          { text: '{"order_id":"A-1042","quantity":1}', mono: true, size: 28, color: colors.user },
        ]}
        center
      />
      <Chip
        x={1290}
        y={400}
        text="スキーマに合う"
        color={colors.ok}
        font={26}
        amount={progress(at(1), 0.2, 0.4)}
      />
      <Arrow
        from={{ x: 1290, y: 450 }}
        to={{ x: 1290, y: 580 }}
        color={colors.accent}
        draw={progress(at(2), 0.6, 0.6)}
      />
      <Card
        x={1290}
        y={700}
        w={760}
        h={150}
        title="返品の受付"
        border={colors.accent}
        dashed
        amount={progress(at(2), 0, 0.5)}
        rows={[{ text: "決まりに合う値だけ", size: 32, weight: 600 }]}
        center
      />
      <QuestionMark x={1790} y={720} amount={progress(at(3), 0, 0.4)} />
    </Stage>
  );
}
