// 文と動きの対応 (左に依頼者、右に Claude の席、上に「直す所」の札)
// 0 「注文サポートに、返品の受付期間を 30 日にする依頼が届きました。」依頼者とスマホの青い吹き出し、Claude の席。
// 1 「直す所を分けて、それぞれを同時に直したいと思います。」橙の「直す所」の札が 2 枚並ぶ。
// 2 「ところが、直す所の数は、依頼ごとに違います。」点線の「直す所 ?」の札が増える。
// 3 「分け方を、前もって書けません。」「前もって書けない」の文字。
// 4 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { ClaudeDesk, Learner, QuestionMark } from "./lib/art";
import { C, Diagram } from "./lib/diagram";
import { Appear, progress } from "./lib/shared";

export default function Ask({ beats }: MotionProps) {
  return (
    <Diagram
      beats={beats}
      seconds={[3.0, 3.0, 2.6, 2.0, 1.6]}
      nodes={[
        { id: "f1", x: 1100, y: 110, w: 220, h: 80, text: ["直す所"], color: C.amber, b: 1 },
        { id: "f2", x: 1360, y: 110, w: 220, h: 80, text: ["直す所"], color: C.amber, b: 1 },
        {
          id: "f3",
          x: 1620,
          y: 110,
          w: 220,
          h: 80,
          text: ["直す所 ?"],
          color: C.amber,
          dashed: true,
          b: 2,
        },
      ]}
      texts={[{ x: 1500, y: 215, text: "分け方を前もって書けない", size: 28, color: C.red, b: 3 }]}
      back={({ at, time }) => (
        <>
          <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
            <g transform="translate(-480 -480)">
              <Learner ask={progress(at(0), 0.3, 0.4)} lines={["受付期間を", "30 日に"]} />
            </g>
          </Appear>
          <Appear x={1350} y={780} amount={progress(at(0), 0.2, 0.5)}>
            <ClaudeDesk time={time} />
          </Appear>
        </>
      )}
      front={({ at }) => <QuestionMark x={830} y={420} amount={progress(at(4), 0, 0.4)} />}
    />
  );
}
