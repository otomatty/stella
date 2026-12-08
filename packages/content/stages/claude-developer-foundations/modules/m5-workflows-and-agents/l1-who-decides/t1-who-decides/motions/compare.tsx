// 文と動きの対応 (2 つの問い合わせ × 2 つの作りの表)
// 0 「同じ 2 つの問い合わせを、2 つの作りに通します。」問い合わせ A・B の札と、上段「コードが手順を決める」・下段「Claude が手順を決める」の見出し。
// 1 「コードで決める作りは、どちらも、調べてから返信します。」上段の A・B に「調べる → 返信」。
// 2 「Claude に任せる作りも、A は、調べてから返信します。」下段の A に「調べる → 返信」。
// 3 「B は、別の商品が届いたという相談なので、履歴も探します。」下段の B に「調べる → 履歴を探す → 返信」。「履歴を探す」をピンクの枠で囲む。
// 4 「手順が変わるのは、Claude に任せる作りだけです。」上段が薄くなり、下段の B の下に「手順が変わる」の札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, Label } from "./lib/figure";
import { Arrow, Chip, colors } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

const A = 480;
const B = 1440;
const ROW1 = 390;
const ROW2 = 710;

function Step({
  x,
  y,
  title,
  color,
  amount,
  frame = 0,
  opacity = 1,
}: {
  x: number;
  y: number;
  title: string;
  color: string;
  amount: number;
  frame?: number;
  opacity?: number;
}) {
  return (
    <Card
      x={x}
      y={y}
      w={210}
      h={96}
      title={title}
      color={color}
      size={30}
      amount={amount}
      frame={frame}
      opacity={opacity}
    />
  );
}

function Link({
  x,
  y,
  draw,
  color,
  opacity = 1,
}: {
  x: number;
  y: number;
  draw: number;
  color: string;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <Arrow from={{ x: x - 20, y }} to={{ x: x + 20, y }} color={color} draw={draw} width={6} />
    </g>
  );
}

export default function Compare({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.8, 3.8, 4.4, 3.6]);
  const row1 = progress(at(1), 0, 0.5);
  const fade1 = 1 - progress(at(4), 0, 0.4) * 0.6;
  const row2a = progress(at(2), 0, 0.5);
  const row2b = progress(at(3), 0, 0.5);
  const head = progress(at(0), 0, 0.5);
  return (
    <Stage>
      <Card
        x={A}
        y={120}
        w={700}
        h={120}
        title="問い合わせ A"
        sub="注文の状況は？"
        size={34}
        subSize={28}
        amount={head}
      />
      <Card
        x={B}
        y={120}
        w={700}
        h={120}
        title="問い合わせ B"
        sub="別の商品が届いた"
        size={34}
        subSize={28}
        amount={head}
      />
      <Label
        x={960}
        y={275}
        text="コードが手順を決める"
        color={colors.app}
        size={34}
        amount={head}
        opacity={fade1}
      />
      <Label
        x={960}
        y={600}
        text="Claude が手順を決める"
        color={colors.claude}
        size={34}
        amount={head}
      />
      {[A, B].map((cx) => (
        <g key={cx}>
          <Step
            x={cx - 130}
            y={ROW1}
            title="調べる"
            color={colors.app}
            amount={row1}
            opacity={fade1}
          />
          <Link x={cx} y={ROW1} draw={row1} color={colors.app} opacity={fade1} />
          <Step
            x={cx + 130}
            y={ROW1}
            title="返信"
            color={colors.claude}
            amount={row1}
            opacity={fade1}
          />
        </g>
      ))}
      <Step x={A - 130} y={ROW2} title="調べる" color={colors.app} amount={row2a} />
      <Link x={A} y={ROW2} draw={row2a} color={colors.claude} />
      <Step x={A + 130} y={ROW2} title="返信" color={colors.claude} amount={row2a} />
      <Step x={B - 270} y={ROW2} title="調べる" color={colors.app} amount={row2b} />
      <Link x={B - 135} y={ROW2} draw={row2b} color={colors.claude} />
      <Step
        x={B}
        y={ROW2}
        title="履歴を探す"
        color={colors.app}
        amount={row2b}
        frame={progress(at(3), 1.6, 0.3) * (1 - progress(at(4), 0, 0.2))}
      />
      <Link x={B + 135} y={ROW2} draw={row2b} color={colors.claude} />
      <Step x={B + 270} y={ROW2} title="返信" color={colors.claude} amount={row2b} />
      <Chip
        x={B}
        y={880}
        text="手順が変わる"
        color={colors.accent}
        solid
        amount={progress(at(4), 0.3, 0.4)}
      />
    </Stage>
  );
}
