// 文と動きの対応 (場面 → やりたいこと → 問い。先週と今週の 2 列で見せる)
// 0 「注文サポートの評価を、毎週 CI で回しています。」先週・今週の列が出る。ロボットとプロンプトの札。
// 1 「指定しているモデルは、どちらも opus です。」両方のロボットの上に紫の札 opus。
// 2 「今週は、プロンプトだけを変えて比べたいと思います。」今週のプロンプトの札の 2 行目がピンクになり、「変えるのはここ」の札。
// 3 「このまま、同じモデルで比べられるでしょうか。」2 体のロボットの間に疑問の印。
//
// 主な矩形 [x, y, 幅, 高さ]: 列の中心 x=600・1320。ロボット中心 y=430。プロンプトの札 [380,640,440,150]・[1100,640,440,150]。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { Arrow, colors, Question, Robot, Tag } from "./lib/parts";

const COLS = [600, 1320];
const NAMES = ["先週", "今週"];

function PromptCard({ x, hot, amount }: { x: number; hot: number; amount: number }) {
  return (
    <Appear x={x} y={715} amount={amount}>
      <g transform="translate(-220 -75)">
        <rect
          width={440}
          height={150}
          rx={18}
          fill={colors.soft}
          stroke={colors.gray}
          strokeWidth={3}
        />
        <text x={28} y={44} fontSize={28} fontWeight={600} fill={colors.ink}>
          プロンプト
        </text>
        <rect x={28} y={64} width={384} height={16} rx={8} fill={colors.gray} />
        <rect x={28} y={96} width={384} height={16} rx={8} fill={colors.gray} />
        <rect x={28} y={96} width={384} height={16} rx={8} fill={colors.accent} opacity={hot} />
      </g>
    </Appear>
  );
}

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 1.6, 2.4, 1.6]);
  const col = progress(at(0), 0, 0.5);
  const tag = progress(at(1), 0, 0.4);
  const hot = progress(at(2), 0, 0.4);
  const ask = progress(at(3), 0, 0.4);
  return (
    <Stage>
      {COLS.map((x, i) => (
        <g key={x}>
          <Appear x={x} y={150} amount={col}>
            <text textAnchor="middle" fontSize={40} fontWeight={700} fill={colors.ink}>
              {NAMES[i]}
            </text>
          </Appear>
          <Robot x={x} y={430} size={340} amount={progress(at(0), 0.2 + i * 0.2, 0.5)} />
          <Tag x={x - 60} y={250} text="opus" fill={colors.alias} amount={tag} />
          <Arrow x1={x} y1={282} x2={x} y2={332} amount={tag} />
          <PromptCard x={x} hot={i === 1 ? hot : 0} amount={progress(at(0), 0.5 + i * 0.2, 0.5)} />
        </g>
      ))}
      <Appear x={1320} y={850} amount={hot}>
        <rect x={-130} y={-24} width={260} height={48} rx={24} fill={colors.accent} />
        <text y={9} textAnchor="middle" fontSize={26} fontWeight={600} fill="white">
          変えるのはここ
        </text>
      </Appear>
      <Question x={960} y={440} amount={ask} />
    </Stage>
  );
}
