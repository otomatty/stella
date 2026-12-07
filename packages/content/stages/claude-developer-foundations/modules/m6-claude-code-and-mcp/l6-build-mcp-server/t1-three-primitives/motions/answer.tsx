// 文と動きの対応 (答え。問題と同じ絵を引き継ぐ)
// 0 「答えは B です。」B に緑の○。
// 1 「プロンプトは、利用者が選んで始めるものだからです。」B の札はそのまま、担当者から案内文へ矢印を強調 (ピンクの枠で担当者を囲む)。
// 2 「A は、Claude が呼ぶ形なので、担当者の操作になりません。」A に赤の ✕。
// 3 「C は、アプリが読む形なので、担当者の操作になりません。」C に赤の ✕。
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
import { ITEMS } from "./quiz";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats);
  const who = progress(at(1), 0, 0.4) * (1 - progress(at(2), 0, 0.3));
  return (
    <Stage>
      <Question text="サーバーでは、何として出しますか？" amount={1} />
      <Appear x={180} y={360} amount={1}>
        <rect width={420} height={220} rx={20} fill={colors.soft} />
        <rect x={40} y={50} width={340} height={14} rx={7} fill={colors.muted} />
        <rect x={40} y={92} width={340} height={14} rx={7} fill={colors.muted} />
        <rect x={40} y={134} width={220} height={14} rx={7} fill={colors.muted} />
        <text x={210} y={-24} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.ink}>
          配送が遅れたときの案内文
        </text>
      </Appear>
      <g transform="translate(900 470)">
        <Person amount={1} focus={who} />
        <text y={110} textAnchor="middle" fontSize={30} fontWeight={600} fill={colors.ink}>
          担当者
        </text>
      </g>
      <Arrow from={{ x: 830, y: 470 }} to={{ x: 620, y: 470 }} color={colors.muted} amount={1} />
      <Choices
        items={ITEMS}
        right={1}
        answer={progress(at(0), 0, 0.4)}
        rejects={[progress(at(2), 0, 0.4), 0, progress(at(3), 0, 0.4)]}
      />
    </Stage>
  );
}
