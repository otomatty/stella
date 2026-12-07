// 文と動きの対応 (問題)
// 0 「配送が遅れたときの案内文があります。」左に案内文の紙が出る。
// 1 「担当者が、必要なときに選んで始めたいと思います。」担当者が出て、紙へ矢印。
// 2 「サーバーでは、何として出せばよいでしょうか。」上に問いの文、右に A・B・C が順に出る。
//
// 主な矩形 [x, y, 幅, 高さ]: 案内文の紙 [180,360,420,220]、担当者 x=900 中心、選択肢 [1240,270,600,160]〜[1240,680,600,160]。
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Arrow,
  Choices,
  colors,
  Person,
  progress,
  Question,
  Stage,
  useBeats,
} from "./lib/kit";

export const ITEMS = [
  { id: "A", lines: ["ツールにして、Claude が", "必要に応じて呼ぶ"] },
  { id: "B", lines: ["プロンプトにして、担当者が", "選んで始める"] },
  { id: "C", lines: ["リソースにして、アプリが", "読んで使う"] },
];

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [2, 3, 3.5]);
  return (
    <Stage>
      <Question text="サーバーでは、何として出しますか？" amount={progress(at(2), 0, 0.45)} />
      <Appear x={180} y={360} amount={progress(at(0), 0, 0.45)}>
        <rect width={420} height={220} rx={20} fill={colors.soft} />
        <rect x={40} y={50} width={340} height={14} rx={7} fill={colors.muted} />
        <rect x={40} y={92} width={340} height={14} rx={7} fill={colors.muted} />
        <rect x={40} y={134} width={220} height={14} rx={7} fill={colors.muted} />
        <text x={210} y={-24} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.ink}>
          配送が遅れたときの案内文
        </text>
      </Appear>
      <g transform="translate(900 470)">
        <Appear amount={progress(at(1), 0, 0.4)}>
          <Person amount={1} focus={0} />
          <text y={110} textAnchor="middle" fontSize={30} fontWeight={600} fill={colors.ink}>
            担当者
          </text>
        </Appear>
      </g>
      <Arrow
        from={{ x: 830, y: 470 }}
        to={{ x: 620, y: 470 }}
        color={colors.muted}
        amount={progress(at(1), 0.2, 0.5)}
      />
      <Choices
        items={ITEMS}
        right={1}
        amounts={[0, 1, 2].map((i) => progress(at(2), 0.3 + i * 0.5, 0.4))}
      />
    </Stage>
  );
}
