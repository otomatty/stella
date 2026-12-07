// 文と動きの対応 (場面 → やりたいこと → 問い。1 つのイラスト)
// 0 「注文サポートが、返品の期限を答えました。」ロボットと青の答えのカードが出る。
// 1 「担当者は、その答えの根拠を、規約で確かめたいと考えています。」規約のシートと担当者・吹き出しが出る。
// 2 「回答に、規約の該当する位置を付けて返したいと思います。」答えのカードから規約の 2 行目へ点線の矢印と点線の枠が出る。
// 3 「どうすればよいでしょうか。」点線の矢印の上に「?」が出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Bubble, Card, colors, Customer, Question, Robot, Sheet } from "./lib/kit";
import { clauses } from "./lib/clauses";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [2.2, 3.4, 3.2, 1.6]);
  const ghost = progress(at(2), 0, 0.4);
  return (
    <Stage>
      <Appear x={300} y={600} amount={progress(at(0), 0, 0.45)}>
        <Robot size={440} />
        <text y={250} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.violet}>
          注文サポート
        </text>
      </Appear>
      <Appear x={780} y={640} amount={progress(at(0), 0.4, 0.45)}>
        <Card
          width={400}
          lines={["30 日以内です"]}
          font={32}
          fill={colors.blue}
          textColor="white"
        />
      </Appear>
      <Appear x={1380} y={330} amount={progress(at(1), 0.3, 0.45)}>
        <Sheet width={800} title="返品規約" rows={clauses.slice(0, 4).map((text) => ({ text }))} />
      </Appear>
      <Appear x={1660} y={800} amount={progress(at(1), 0, 0.45)}>
        <Customer size={300} />
      </Appear>
      <Appear x={1230} y={800} amount={progress(at(1), 0.5, 0.45)}>
        <Bubble width={480} lines={["答えの根拠を、", "規約で確かめたい"]} />
      </Appear>
      <g opacity={ghost}>
        <rect
          x={995}
          y={308}
          width={770}
          height={48}
          rx={12}
          fill="none"
          stroke={colors.accent}
          strokeWidth={4}
          strokeDasharray="12 10"
        />
        <path
          d="M 900 600 C 900 480 960 400 990 340"
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
          strokeDasharray="12 10"
          strokeLinecap="round"
        />
      </g>
      <Appear x={900} y={470} amount={progress(at(3), 0, 0.4)}>
        <Question />
      </Appear>
    </Stage>
  );
}
