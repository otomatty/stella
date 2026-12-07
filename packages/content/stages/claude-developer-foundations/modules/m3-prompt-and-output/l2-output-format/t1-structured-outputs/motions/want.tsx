// 文と動きの対応 (左に利用者、右に問い合わせの文面と受け取りたい形)
// 0 「利用者から、返品についての問い合わせが届きました。」スマホに青い吹き出し。
// 1 「文面には、注文番号と用件が書かれています。」問い合わせの文面の札が出て、注文番号と用件の行をピンクで示す。
// 2 「この 2 つを、毎回同じ形の JSON で受け取りたいと思います。」受け取りたい形の点線の札が出て、矢印が伸びる。
// 3 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Customer } from "./lib/customer";
import { Appear, Arrow, Card, QuestionMark, Stage, colors, progress, useBeats } from "./lib/kit";

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats, [2.8, 2.8, 3.4, 1.6]);
  return (
    <Stage>
      <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-480 -480)">
          <Customer ask={progress(at(0), 0.3, 0.4)} />
        </g>
      </Appear>
      <Card
        x={1290}
        y={290}
        w={700}
        h={190}
        title="問い合わせの文面"
        border={colors.user}
        amount={progress(at(1), 0, 0.4)}
        rows={[
          { text: "注文 A-1042 を返品したいです。", color: colors.user },
          { text: "サイズが合いませんでした。", color: colors.user },
        ]}
        frame={progress(at(1), 0.8, 0.4)}
      />
      <Arrow
        from={{ x: 1290, y: 420 }}
        to={{ x: 1290, y: 560 }}
        color={colors.accent}
        draw={progress(at(2), 0.6, 0.6)}
      />
      <Card
        x={1290}
        y={700}
        w={700}
        h={190}
        title="受け取りたい形"
        border={colors.accent}
        dashed
        amount={progress(at(2), 0, 0.5)}
        rows={[
          { text: "注文番号　？", weight: 600 },
          { text: "用件　　　？", weight: 600 },
        ]}
      />
      <QuestionMark x={1740} y={720} amount={progress(at(3), 0, 0.4)} />
    </Stage>
  );
}
