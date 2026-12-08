// 文と動きの対応 (試験ガイド)
// (「出題の範囲と配点は、試験ガイドで確かめます。」は用語「試験ガイド」を重ねる文で、この部品の beats には入らない。以降の番号は beats の添字)
// 0 「試験ガイドには、八つの分野と、配点の比率が載っています。」「試験ガイド」の札と、8 本の棒。
// 1 「アプリケーションと統合は、20% で最も大きい分野です。」2 本目をピンクの枠で囲む。
// 2 「準備の講座は、Partner Academy で受けられます。」右上に「Partner Academy」の札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, Ring, Txt } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const ROWS = [
  ["エージェントとワークフロー", 17],
  ["アプリケーションと統合", 20],
  ["Claude Code", 8],
  ["評価・テスト・デバッグ", 10],
  ["モデルの選択と最適化", 12],
  ["プロンプトとコンテキスト", 15],
  ["セキュリティと安全性", 8],
  ["ツールと MCP", 10],
] as const;
const X0 = 780;
const Y = (i: number) => 290 + i * 86;

export default function Guide({ beats }: MotionProps) {
  const at = useBeats(beats, [4.4, 4.0, 3.4]);
  return (
    <Stage>
      <Chip
        x={760}
        y={140}
        text="試験ガイド"
        font={56}
        color={colors.violet}
        solid
        amount={progress(at(0), 0, 0.4)}
      />
      {ROWS.map(([name, pct], i) => (
        <Appear key={name} x={0} y={0} amount={progress(at(0), 0.3 + i * 0.25, 0.4)}>
          <Txt x={X0 - 24} y={Y(i) + 12} size={34} anchor="end">
            {name}
          </Txt>
          <rect
            x={X0}
            y={Y(i) - 26}
            width={pct * 40}
            height={52}
            rx={10}
            fill={i === 1 ? colors.violet : colors.violet}
            opacity={i === 1 ? 1 : 0.55}
          />
          <Txt x={X0 + pct * 40 + 18} y={Y(i) + 12} size={34} anchor="start">
            {pct}%
          </Txt>
        </Appear>
      ))}
      <Ring x={X0 + 520 - 280} y={Y(1)} w={1480} h={52} amount={progress(at(1), 0, 0.3)} />
      <Chip
        x={1560}
        y={140}
        text="Partner Academy"
        font={46}
        color={colors.blue}
        solid
        amount={progress(at(2), 0, 0.4)}
      />
    </Stage>
  );
}
