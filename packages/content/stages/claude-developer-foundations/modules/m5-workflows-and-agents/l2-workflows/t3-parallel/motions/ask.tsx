// 文と動きの対応 (左に利用者、右に Claude の席、上に 2 つの仕事の札)
// 0 「利用者の問い合わせが、注文サポートに届きました。」利用者とスマホの青い吹き出し、Claude の席。
// 1 「返信の答えを作り、不適切な依頼かの確認も、したいと思います。」青の「答えを作る」・紫の「不適切か確認」の札。
// 2 「この 2 つは、互いの結果を使いません。」札の間に「結果は使わない」の文字。
// 3 「どうすれば、早く終えられるでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { ClaudeDesk, Learner, QuestionMark } from "./lib/art";
import { C, Diagram } from "./lib/diagram";
import { Appear, progress } from "./lib/shared";

export default function Ask({ beats }: MotionProps) {
  return (
    <Diagram
      beats={beats}
      seconds={[2.4, 3.4, 2.6, 2.2]}
      nodes={[
        {
          id: "answer",
          x: 1240,
          y: 110,
          w: 330,
          h: 90,
          text: ["答えを作る"],
          color: C.blue,
          solid: true,
          b: 1,
        },
        {
          id: "screen",
          x: 1640,
          y: 110,
          w: 330,
          h: 90,
          text: ["不適切か確認"],
          color: C.violet,
          solid: true,
          b: 1,
        },
      ]}
      texts={[{ x: 1440, y: 215, text: "互いの結果は使わない", size: 28, b: 2 }]}
      back={({ at, time }) => (
        <>
          <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
            <g transform="translate(-480 -480)">
              <Learner ask={progress(at(0), 0.3, 0.4)} lines={["注文は", "いつ届く？"]} />
            </g>
          </Appear>
          <Appear x={1350} y={780} amount={progress(at(0), 0.2, 0.5)}>
            <ClaudeDesk time={time} />
          </Appear>
        </>
      )}
      front={({ at }) => <QuestionMark x={830} y={420} amount={progress(at(3), 0, 0.4)} />}
    />
  );
}
