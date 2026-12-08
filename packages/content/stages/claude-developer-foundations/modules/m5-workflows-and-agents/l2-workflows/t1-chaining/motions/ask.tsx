// 文と動きの対応 (左に利用者、右に Claude の席、上に「やりたいこと」の札)
// 0 「返品したい利用者から、問い合わせが届きました。」利用者とスマホの青い吹き出し、Claude の席が出る。
// 1 「注文サポートは、返信の構成を作り、そこから本文を書いて返したいと思います。」青の「返信の構成」・紫の「本文」の札と矢印。
// 2 「構成に抜けがないかを、確かめてから本文を書きたいと思います。」橙の点線の札「確かめる」が矢印の途中に出る。
// 3 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { ClaudeDesk, Learner, QuestionMark } from "./lib/art";
import { C, Diagram } from "./lib/diagram";
import { Appear, progress } from "./lib/shared";

export default function Ask({ beats }: MotionProps) {
  return (
    <Diagram
      beats={beats}
      seconds={[2.6, 3.4, 3.2, 1.6]}
      nodes={[
        {
          id: "outline",
          x: 1110,
          y: 150,
          w: 250,
          h: 90,
          text: ["返信の構成"],
          color: C.blue,
          b: 1,
        },
        {
          id: "check",
          x: 1420,
          y: 150,
          w: 210,
          h: 90,
          text: ["確かめる"],
          color: C.amber,
          dashed: true,
          b: 2,
        },
        { id: "draft", x: 1730, y: 150, w: 210, h: 90, text: ["本文"], color: C.violet, b: 1 },
      ]}
      arrows={[{ from: [1240, 150], to: [1620, 150], color: C.ink, b: 1 }]}
      back={({ at, time }) => (
        <>
          <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
            <g transform="translate(-480 -480)">
              <Learner ask={progress(at(0), 0.3, 0.4)} lines={["返品したい", "のですが"]} />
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
