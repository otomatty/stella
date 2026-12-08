// 文と動きの対応 (場面 → やりたいこと → 問い。1 つのイラスト)
// 0 「注文サポートに、返品規約を渡しています。」ロボットと返品規約のシートが出る。
// 1 「規約には、返品は 30 日以内と書いてあります。」シートの 1 行目に青の帯が付く。
// 2 「利用者が、返品の送料は誰が払うのかと尋ねました。」利用者と青の吹き出しが出る。
// 3 「規約に、送料のことは書かれていません。」シートの下に、点線の空の行が出る。
// 4 「規約にないことは、分からないと答えさせたいと思います。」ロボットの上に、点線の返事の札が出る。
// 5 「どうすればよいでしょうか。」点線の返事の札の上に「?」が出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Bubble, colors, Customer, Question, Robot, Sheet } from "./lib/kit";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const rows = ["返品は届いてから 30 日以内", "返品の受付は、注文履歴から", "未開封の商品に限ります"];

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [2.2, 2.4, 2.8, 2.4, 3.2, 1.6]);
  const ghost = progress(at(3), 0, 0.4);
  const reply = progress(at(4), 0, 0.4);
  return (
    <Stage>
      <Appear x={380} y={640} amount={progress(at(0), 0, 0.45)}>
        <Robot size={440} />
        <text y={250} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.violet}>
          注文サポート
        </text>
      </Appear>
      <Appear x={1010} y={380} amount={progress(at(0), 0.3, 0.45)}>
        <Sheet
          width={660}
          title="返品規約"
          rows={rows.map((text, i) => ({
            text,
            color: colors.blue,
            amount: i === 0 ? progress(at(1), 0, 0.4) : 0,
          }))}
        />
      </Appear>
      <Appear x={1010} y={578} amount={ghost}>
        <rect
          x={-330}
          y={-26}
          width={660}
          height={52}
          rx={12}
          fill="none"
          stroke={colors.faint}
          strokeWidth={4}
          strokeDasharray="12 10"
        />
        <text x={-290} y={9} fontSize={26} fill={colors.faint}>
          送料のこと
        </text>
      </Appear>
      <Appear x={1560} y={720} amount={progress(at(2), 0, 0.45)}>
        <Customer size={360} />
      </Appear>
      <Appear x={1560} y={470} amount={progress(at(2), 0.3, 0.45)}>
        <Bubble width={470} lines={["返品の送料は、", "誰が払いますか"]} />
      </Appear>
      <Appear x={1010} y={790} amount={reply}>
        <rect
          x={-310}
          y={-62}
          width={620}
          height={124}
          rx={16}
          fill="none"
          stroke={colors.accent}
          strokeWidth={4}
          strokeDasharray="12 10"
        />
        <text y={-6} textAnchor="middle" fontSize={30} fontWeight={600} fill={colors.muted}>
          規約に記載がないので、
        </text>
        <text y={36} textAnchor="middle" fontSize={30} fontWeight={600} fill={colors.muted}>
          分かりません
        </text>
      </Appear>
      <Appear x={1010} y={690} amount={progress(at(5), 0, 0.4)}>
        <Question />
      </Appear>
    </Stage>
  );
}
