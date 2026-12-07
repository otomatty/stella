// 文と動きの対応 (左に利用者、右に Claude の席、上に「やりたいこと」の札)
// 0 「利用者の返品の問い合わせに、Claude が返信の下書きを作りました。」利用者とスマホの青い吹き出し、Claude の席。紫の「下書き」の札。
// 1 「この下書きを、基準で指摘してもらい、直してから返したいと思います。」橙の「指摘」、紫の「直した返信」の札と矢印。
// 2 「直す回数には、上限を決めておきたいと思います。」点線の「3 回まで」の札。
// 3 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { ClaudeDesk, Learner, QuestionMark } from "./lib/art";
import { C, Diagram } from "./lib/diagram";
import { Appear, progress } from "./lib/shared";

export default function Ask({ beats }: MotionProps) {
  return (
    <Diagram
      beats={beats}
      seconds={[3.2, 3.6, 2.6, 1.6]}
      nodes={[
        { id: "draft", x: 1090, y: 110, w: 220, h: 80, text: ["下書き"], color: C.violet, b: 0 },
        { id: "note", x: 1380, y: 110, w: 220, h: 80, text: ["指摘"], color: C.amber, b: 1 },
        {
          id: "fixed",
          x: 1670,
          y: 110,
          w: 250,
          h: 80,
          text: ["直した返信"],
          color: C.violet,
          b: 1,
        },
        {
          id: "limit",
          x: 1530,
          y: 225,
          w: 230,
          h: 64,
          text: ["3 回まで"],
          color: C.ink,
          dashed: true,
          font: 26,
          b: 2,
        },
      ]}
      arrows={[
        { from: [1205, 110], to: [1265, 110], color: C.ink, b: 1 },
        { from: [1495, 110], to: [1535, 110], color: C.ink, b: 1 },
      ]}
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
