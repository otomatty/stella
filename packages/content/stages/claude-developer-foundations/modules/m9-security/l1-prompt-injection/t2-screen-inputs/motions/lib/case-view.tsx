import { Arrow, Chip, colors } from "./ui";

/** 確認の問題と答えで共通の、左側の流れの図。x=80..920。 */
export function CaseView({ amount = 1 }: { amount?: number }) {
  return (
    <g opacity={amount}>
      <Chip x={500} y={400} text="利用者の入力" color={colors.app} solid />
      <Arrow from={{ x: 500, y: 455 }} to={{ x: 500, y: 535 }} />
      <Chip x={500} y={600} text="小さいモデル" color={colors.claude} />
      <Arrow from={{ x: 500, y: 655 }} to={{ x: 500, y: 735 }} />
      <Chip x={500} y={800} text="本処理" color={colors.claude} solid />
    </g>
  );
}
