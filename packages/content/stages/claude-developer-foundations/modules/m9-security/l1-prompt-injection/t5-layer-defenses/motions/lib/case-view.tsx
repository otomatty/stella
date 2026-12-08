import { Arrow, Chip, colors } from "./ui";

/** 確認の問題と答えで共通の、左側の状況の図。x=60..940。 */
export function CaseView({ amount = 1, reach = 1 }: { amount?: number; reach?: number }) {
  const ys = [330, 540, 750];
  return (
    <g>
      <Chip
        x={300}
        y={ys[0]}
        text="入口: すり抜けた"
        color={colors.red}
        font={34}
        amount={amount}
      />
      <Arrow
        from={{ x: 300, y: ys[0] + 50 }}
        to={{ x: 300, y: ys[1] - 50 }}
        color={colors.ink}
        draw={amount}
      />
      <Chip
        x={300}
        y={ys[1]}
        text="処理: 指示が届いた"
        color={colors.red}
        font={34}
        amount={reach}
      />
      <Arrow
        from={{ x: 300, y: ys[1] + 50 }}
        to={{ x: 300, y: ys[2] - 50 }}
        color={colors.ink}
        draw={reach}
      />
      <Chip
        x={300}
        y={ys[2]}
        text="出口: 外への送信"
        color={colors.outside}
        font={34}
        amount={reach}
      />
    </g>
  );
}
