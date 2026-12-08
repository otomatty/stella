// 文と動きの対応 (左に利用者、右に Claude の席、上に「やりたいこと」の札)
// 0 「利用者からは、返金・技術・一般の、3 種類の問い合わせが届きます。」利用者とスマホ、上の段に 3 種類の札 (青・紫・橙)。
// 1 「種類ごとに、合った手順で答えたいと思います。」下の段に手順の札 3 枚。
// 2 「簡単な質問は、小さいモデルに任せたいと思います。」「小さいモデル」の札が一般の列に出る。
// 3 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { ClaudeDesk, Learner, QuestionMark } from "./lib/art";
import { C, Diagram } from "./lib/diagram";
import { Appear, progress } from "./lib/shared";

export default function Ask({ beats }: MotionProps) {
  return (
    <Diagram
      beats={beats}
      seconds={[3.2, 2.4, 2.8, 1.6]}
      nodes={[
        {
          id: "k1",
          x: 1090,
          y: 90,
          w: 250,
          h: 70,
          text: ["返金"],
          color: C.blue,
          solid: true,
          b: 0,
        },
        {
          id: "k2",
          x: 1390,
          y: 90,
          w: 250,
          h: 70,
          text: ["技術"],
          color: C.violet,
          solid: true,
          b: 0,
        },
        {
          id: "k3",
          x: 1690,
          y: 90,
          w: 250,
          h: 70,
          text: ["一般"],
          color: C.amber,
          solid: true,
          b: 0,
        },
        { id: "p1", x: 1090, y: 185, w: 250, h: 70, text: ["返金の手順"], color: C.blue, b: 1 },
        { id: "p2", x: 1390, y: 185, w: 250, h: 70, text: ["技術の手順"], color: C.violet, b: 1 },
        { id: "p3", x: 1690, y: 185, w: 250, h: 70, text: ["一般の手順"], color: C.amber, b: 1 },
        {
          id: "small",
          x: 1740,
          y: 275,
          w: 230,
          h: 64,
          text: ["小さいモデル"],
          color: C.amber,
          dashed: true,
          font: 26,
          b: 2,
        },
      ]}
      back={({ at, time }) => (
        <>
          <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
            <g transform="translate(-480 -480)">
              <Learner ask={progress(at(0), 0.3, 0.4)} lines={["アプリが", "開けません"]} />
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
