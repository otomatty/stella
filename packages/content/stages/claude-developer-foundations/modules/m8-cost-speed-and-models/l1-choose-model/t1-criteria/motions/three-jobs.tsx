// 文と動きの対応 (場面 → やりたいこと → 問い。1 つのイラスト)
// 0 「注文サポートで、3 つの処理が動いています。」3 枚の処理の札 (分類・下書き・相談の判断) が順に出る。
// 1 「どの処理も、Claude に任せています。」各札の下に「Claude」の枠が出る。
// 2 「それぞれに合うモデルを、選びたいと思います。」枠が点線の「合うモデル」に替わり、ピンクの枠で囲む。
// 3 「どうやって選べばよいでしょうか。」3 つの枠の上に疑問の印。
//
// 主な矩形 [x, y, 幅, 高さ]: 処理の札 [120,310,480,240] ほか 2 枚 (x=720・1320)、枠 [160,650,400,120] ほか。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Card, colors, progress, Question, Stage, useBeats } from "./lib/kit";

const JOBS = [
  { x: 360, lines: ["問い合わせの", "分類"] },
  { x: 960, lines: ["返信の", "下書き"] },
  { x: 1560, lines: ["難しい相談の", "判断"] },
];

export default function ThreeJobs({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 1.8, 2.6, 1.6]);
  return (
    <Stage>
      {JOBS.map((job, i) => {
        const claude = progress(at(1), i * 0.25, 0.4) * (1 - progress(at(2), 0, 0.3));
        const wish = progress(at(2), i * 0.1, 0.4);
        return (
          <g key={job.x}>
            <Card
              x={job.x}
              y={430}
              w={480}
              h={240}
              lines={job.lines}
              font={44}
              amount={progress(at(0), i * 0.5, 0.45)}
            />
            <Card
              x={job.x}
              y={710}
              w={400}
              h={120}
              lines={["Claude"]}
              font={40}
              color={colors.ink}
              fill={colors.gray}
              amount={claude}
            />
            <Appear x={job.x} y={710} amount={wish}>
              <rect
                x={-200}
                y={-60}
                width={400}
                height={120}
                rx={20}
                fill="white"
                stroke={colors.power}
                strokeWidth={5}
                strokeDasharray="14 10"
              />
              <text y={14} textAnchor="middle" fontSize={40} fontWeight={600} fill={colors.power}>
                合うモデル
              </text>
              <rect
                x={-208}
                y={-68}
                width={416}
                height={136}
                rx={24}
                fill="none"
                stroke={colors.accent}
                strokeWidth={5}
              />
            </Appear>
            <Question x={job.x} y={190} amount={progress(at(3), i * 0.15, 0.4)} />
          </g>
        );
      })}
    </Stage>
  );
}
