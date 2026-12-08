// 文と動きの対応 (左に利用者、右に規程の順番と記録の札)
// 0 「利用者が、注文の返金を申請しました。」スマホに青い吹き出し。
// 1 「返金の審査は、規程で、進める順番が決まっています。」右に「注文を照合する」「到着を確認する」「返金額を計算する」の札が矢印でつながって出る。
// 2 「あとから、規程どおりに進んだかを、記録で説明したいと思います。」スマホにピンク点線の吹き出しと、下に「実行の記録」の点線の札。
// 3 「どうすれば、説明できる形になるでしょうか。」札の右にピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card } from "./lib/figure";
import { Arrow, colors, Learner, QuestionMark } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const steps = ["注文を照合する", "到着を確認する", "返金額を計算する"];

export default function Ask({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 4.2, 5.2, 3.4]);
  return (
    <Stage>
      <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-480 -480)">
          <Learner
            ask={progress(at(0), 0.3, 0.4)}
            askLines={["返金したい", "のですが"]}
            notice={progress(at(2), 0.1, 0.5)}
            noticeLines={["順番を", "説明したい"]}
          />
        </g>
      </Appear>
      {steps.map((title, i) => (
        <g key={title}>
          <Card
            x={1350}
            y={230 + i * 190}
            w={440}
            h={100}
            title={title}
            color={colors.app}
            size={34}
            amount={progress(at(1), 0.3 + i * 0.5, 0.4)}
          />
          {i < 2 ? (
            <Arrow
              from={{ x: 1350, y: 285 + i * 190 }}
              to={{ x: 1350, y: 362 + i * 190 }}
              color={colors.app}
              draw={progress(at(1), 0.6 + i * 0.5, 0.4)}
              width={6}
            />
          ) : null}
        </g>
      ))}
      <Card
        x={1350}
        y={800}
        w={440}
        h={100}
        title="実行の記録"
        color={colors.ink}
        dashed
        size={34}
        amount={progress(at(2), 0.6, 0.4)}
      />
      <QuestionMark x={1780} y={560} amount={progress(at(3), 0, 0.4)} />
    </Stage>
  );
}
