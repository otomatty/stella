import { InquiryCard } from "./case";
import { Arrow, Chip, colors } from "./ui";

/** 確認の問題と答えで共通の、左側の状況の図。x=80..920。 */
export function CaseView({ arrow = 1 }: { arrow?: number }) {
  return (
    <g>
      <InquiryCard x={500} y={560} w={800} label="届いた問い合わせ" />
      <Arrow from={{ x: 500, y: 740 }} to={{ x: 500, y: 830 }} draw={arrow} />
      <Chip x={500} y={890} text="Claude" color={colors.claude} />
    </g>
  );
}
