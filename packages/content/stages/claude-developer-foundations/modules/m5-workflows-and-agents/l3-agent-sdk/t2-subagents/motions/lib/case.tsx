import { colors, Cross, Line } from "./parts";
import { HistoryCard, Reply, SubBox } from "./agents";

/** 確認の問題と答えで共通の、左側の状況の図。x=100..1200。 */
export function CaseView({
  card = 1,
  box = 1,
  mail = 1,
  block = 0,
  frame = 0,
}: {
  card?: number;
  box?: number;
  mail?: number;
  block?: number;
  frame?: number;
}) {
  return (
    <g>
      <text
        x={600}
        y={215}
        textAnchor="middle"
        fontSize={28}
        fontWeight={700}
        fill={colors.claude}
        opacity={card}
      >
        親の会話
      </text>
      <HistoryCard
        x={600}
        y={300}
        w={560}
        text="決めたこと: 配送先は会社の住所"
        amount={card}
        frame={frame}
      />
      <Line from={{ x: 600, y: 360 }} to={{ x: 600, y: 560 }} color={colors.faint} draw={block} />
      <Cross x={600} y={460} amount={block} />
      <SubBox x={250} y={570} w={700} h={260} title="確認メールの担当" amount={box} />
      <Reply x={600} y={740} w={600} text="お届け先: 元の住所" amount={mail} />
    </g>
  );
}
