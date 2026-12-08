// 文と動きの対応 (夜間の分類の絵 1 枚で、場面 → やりたいこと → 問い)
// 0 「夜のあいだに、注文サポートの問い合わせ 1 万件を、分類しています。」月と問い合わせの束 (1 万件の札) が出る。
// 1 「どの問い合わせにも、同じ長い手引きが付いています。」束の全体をピンクの枠で囲む。
// 2 「バッチの半額に、キャッシュの割引も重ねたいと思います。」右に紫の「バッチ 半額」と灰の「キャッシュ」の札。
// 3 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Focus, QuestionMark, Tag } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

function Slip({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={520} height={150} rx={16} fill="white" stroke={colors.gray} strokeWidth={5} />
      <rect x={24} y={24} width={72} height={102} rx={8} fill={colors.guide} />
      <rect x={38} y={50} width={44} height={8} rx={4} fill="white" />
      <rect x={38} y={72} width={44} height={8} rx={4} fill="white" />
      <rect x={124} y={44} width={340} height={18} rx={9} fill={colors.gray} />
      <rect x={124} y={84} width={250} height={18} rx={9} fill={colors.gray} />
    </g>
  );
}

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Appear x={330} y={330} amount={progress(at(0), 0, 0.5)}>
        <circle r={86} fill={colors.soft} stroke={colors.gray} strokeWidth={5} />
        <circle cx={34} cy={-14} r={74} fill="white" />
      </Appear>
      <Appear x={0} y={0} amount={progress(at(0), 0.2, 0.5)}>
        <Slip x={620} y={300} />
        <Slip x={640} y={370} />
        <Slip x={660} y={440} />
      </Appear>
      <Tag x={1230} y={300} text="1 万件" font={34} amount={progress(at(0), 0.5, 0.4)} />
      <Focus
        x={620}
        y={300}
        width={560}
        height={290}
        amount={progress(at(1), 0, 0.4) * (1 - progress(at(2), 0, 0.3))}
      />
      <Tag
        x={1300}
        y={400}
        text="バッチ 半額"
        font={34}
        fill={colors.batch}
        color="white"
        stroke={colors.batch}
        amount={progress(at(2), 0, 0.4)}
      />
      <Appear x={1420} y={530} amount={progress(at(2), 0.3, 0.4)}>
        <text textAnchor="middle" fontSize={56} fontWeight={700} fill={colors.ink}>
          +
        </text>
      </Appear>
      <Tag
        x={1300}
        y={570}
        text="キャッシュ"
        font={34}
        fill={colors.cache}
        color="white"
        stroke={colors.cache}
        amount={progress(at(2), 0.6, 0.4)}
      />
      <QuestionMark x={1020} y={850} amount={progress(at(3), 0, 0.4)} />
    </Stage>
  );
}
