// 文と動きの対応 (左に利用者、右に 3 つの仕事の札)
// 0 「注文サポートには、いくつかの仕事があります。」スマホに青い吹き出し。
// 1 「1 つ目は、問い合わせから要点を抜き出して、返信を書く仕事です。」「返信の下書きを作る」の札。
// 2 「2 つ目は、問い合わせを、配送、返品、その他に分ける仕事です。」「問い合わせを振り分ける」の札。
// 3 「3 つ目は、注文が届かない原因を、調べて突き止める仕事です。」「届かない原因を調べる」の札。
// 4 「3 つの仕事を、ワークフローとエージェントに作り分けたいと思います。」スマホにピンク点線の吹き出し。
// 5 「どうやって決めればよいでしょうか。」札の右にピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card } from "./lib/figure";
import { colors, Learner, QuestionMark } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Ask({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 5.0, 5.0, 5.0, 5.4, 2.4]);
  const titles = ["返信の下書きを作る", "問い合わせを振り分ける", "届かない原因を調べる"];
  return (
    <Stage>
      <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-480 -480)">
          <Learner
            ask={progress(at(0), 0.3, 0.4)}
            askLines={["注文のことで", "相談です"]}
            notice={progress(at(4), 0.1, 0.5)}
            noticeLines={["仕事ごとに", "作り分けます"]}
          />
        </g>
      </Appear>
      {titles.map((title, i) => (
        <Card
          key={title}
          x={1400}
          y={260 + i * 230}
          w={600}
          h={130}
          title={title}
          color={colors.ink}
          size={36}
          amount={progress(at(i + 1), 0, 0.4)}
        />
      ))}
      <QuestionMark x={1830} y={560} amount={progress(at(5), 0, 0.4)} />
    </Stage>
  );
}
