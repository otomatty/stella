// 文と動きの対応 (場面 → やりたいこと → 問い。1 つのイラスト)
// 0 「注文サポートは、2 種類の資料に基づいて答えます。」ロボットが出る。
// 1 「1 つは、年に 1 度だけ更新する、短い返品規約です。」左に返品規約のシートと青の札「年に 1 度の更新」が出る。
// 2 「もう 1 つは、毎日更新する、とても大量の商品の資料です。」右に重なった資料の束と橙の札「毎日更新」が出る。
// 3 「どちらの資料からも、根拠のある答えを返したいと思います。」2 つの資料からロボットへ点線の矢印、ロボットから点線の答えの札へ矢印が出る。
// 4 「どうすればよいでしょうか。」点線の答えの札の上に「?」が出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Pill, Question, Robot, Sheet } from "./lib/kit";
import { clauses } from "./lib/data";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [2.6, 3.2, 3.6, 3.6, 1.6]);
  const ghost = progress(at(3), 0, 0.5);
  const dash = {
    fill: "none",
    stroke: colors.accent,
    strokeWidth: 5,
    strokeDasharray: "12 10",
    strokeLinecap: "round" as const,
  };
  return (
    <Stage>
      <Appear x={900} y={620} amount={progress(at(0), 0, 0.45)}>
        <Robot size={380} />
        <text y={230} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.violet}>
          注文サポート
        </text>
      </Appear>
      <Appear x={420} y={330} amount={progress(at(1), 0, 0.45)}>
        <Sheet width={560} title="返品規約" rows={clauses.map((text) => ({ text }))} />
      </Appear>
      <Appear x={300} y={510} amount={progress(at(1), 0.4, 0.4)}>
        <Pill text="年に 1 度の更新" color={colors.blue} mono={false} />
      </Appear>
      <Appear x={1480} y={330} amount={progress(at(2), 0, 0.45)}>
        {[3, 2, 1, 0].map((k) => (
          <rect
            key={k}
            x={-260 + k * 16}
            y={-150 - k * 16}
            width={520}
            height={300}
            rx={16}
            fill={colors.paper}
            stroke={colors.faint}
            strokeWidth={3}
          />
        ))}
        <text x={-230} y={-96} fontSize={32} fontWeight={700} fill={colors.muted}>
          商品の資料
        </text>
        <text x={-230} y={-40} fontSize={28} fill={colors.ink}>
          数万ページ
        </text>
      </Appear>
      <Appear x={1300} y={540} amount={progress(at(2), 0.5, 0.4)}>
        <Pill text="毎日更新" color={colors.amber} mono={false} />
      </Appear>
      <g opacity={ghost}>
        <path d="M 520 520 C 600 620 700 640 760 640" {...dash} />
        <path d="M 1380 500 C 1300 620 1160 640 1060 640" {...dash} />
        <path d="M 1000 740 C 1100 790 1180 790 1230 790" {...dash} />
      </g>
      <Appear x={1480} y={790} amount={ghost}>
        <rect x={-240} y={-55} width={480} height={110} rx={16} {...dash} />
        <text y={12} textAnchor="middle" fontSize={34} fontWeight={600} fill={colors.muted}>
          根拠のある答え
        </text>
      </Appear>
      <Appear x={1480} y={670} amount={progress(at(4), 0, 0.4)}>
        <Question />
      </Appear>
    </Stage>
  );
}
