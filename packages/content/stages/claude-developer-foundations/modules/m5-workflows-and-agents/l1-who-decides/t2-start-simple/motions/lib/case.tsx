import { colors, Slip } from "./parts";

export const choiceItems = [
  { id: "A", lines: ["1 回の呼び出しを", "選ぶ"] },
  { id: "B", lines: ["3 つの作りを選ぶ。", "手順が多いほど丁寧だから"] },
  { id: "C", lines: ["フレームワークに替えて、", "中の動きは見ない"] },
];

/** 問題と答えで共通の、左側の状況。x=100..1160。 */
export function CaseView({
  first = 1,
  second = 1,
  frame = 0,
}: {
  first?: number;
  second?: number;
  frame?: number;
}) {
  return (
    <g>
      <Slip
        x={630}
        y={260}
        width={960}
        title="評価のセットの結果"
        rows={[
          { text: "1 回の呼び出し", color: colors.app },
          { text: "必要な正確さを満たす", color: colors.ink },
        ]}
        fontSize={34}
        amount={first}
        frame={frame}
      />
      <Slip
        x={630}
        y={560}
        width={960}
        rows={[
          { text: "Claude 3 つの作り", color: colors.claude },
          { text: "正確さは同じ・待ち時間と費用が増える", color: colors.ink },
        ]}
        fontSize={34}
        border={colors.claude}
        amount={second}
      />
    </g>
  );
}
