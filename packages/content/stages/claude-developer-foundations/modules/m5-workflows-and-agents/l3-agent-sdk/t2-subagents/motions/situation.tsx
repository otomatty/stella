// 文と動きの対応 (左に親のロボット、中央に会話の札、右に空の枠)
// 0 「利用者が、注文 O-42 の返品を頼んできました。」ロボットが出て、会話の 1 枚目の札が出る。
// 1 「親のエージェントとの会話で、返金は元のカードへ戻すと決まりました。」会話の 2 枚目の札が出る。
// 2 「返品の案内文は、別のエージェントに書かせたいと思います。」右にピンクの破線の枠「案内文の担当」が出る。
// 3 「決まった返金方法も、案内文に入れたいとします。」2 枚目の札をピンクの枠で囲み、右の枠へ矢印。
// 4 「どうすればよいでしょうか。」ピンクの「?」が出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { HistoryCard, SubBox } from "./lib/agents";
import { Chip, colors, Line, QuestionMark, Robot } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 4.2, 3.6, 3.4, 1.6]);
  return (
    <Stage>
      <Appear amount={progress(at(0), 0, 0.5)}>
        <Robot x={420} y={620} size={520} />
        <rect x={150} y={860} width={540} height={26} rx={13} fill={colors.gray} />
      </Appear>
      <Chip
        x={420}
        y={960}
        text="親のエージェント"
        color={colors.claude}
        solid
        font={30}
        amount={progress(at(0), 0.2, 0.4)}
      />
      <text
        x={1000}
        y={235}
        textAnchor="middle"
        fontSize={30}
        fontWeight={700}
        fill={colors.claude}
        opacity={progress(at(0), 0.4, 0.4)}
      >
        親の会話
      </text>
      <HistoryCard
        x={1000}
        y={330}
        text="利用者: O-42 を返品したい"
        w={460}
        amount={progress(at(0), 0.6, 0.4)}
      />
      <HistoryCard
        x={1000}
        y={440}
        text="決めたこと: 返金は元のカードへ"
        w={460}
        amount={progress(at(1), 0, 0.4)}
        frame={progress(at(3), 0, 0.3)}
      />
      <SubBox
        x={1400}
        y={290}
        w={460}
        h={420}
        title="案内文の担当"
        amount={progress(at(2), 0, 0.4)}
        solid={0}
        dashed={1}
      />
      <Line
        from={{ x: 1240, y: 440 }}
        to={{ x: 1390, y: 440 }}
        color={colors.accent}
        draw={progress(at(3), 0.3, 0.5)}
      />
      <QuestionMark x={1630} y={560} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
