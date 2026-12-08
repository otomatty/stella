// 文と動きの対応 (左に利用者、右に Claude の席。机の上にツールの札)
// 0 「利用者が、注文サポートに問い合わせました。」利用者と Claude の席が出て、青い吹き出しに問い合わせ。
// 1 「注文サポートには、注文を調べる get_order_status があります。」机の上に、ツールの札が出る。
// 2 「注文の状況を尋ねられたときに、このツールを使わせたいと思います。」Claude から札へ紫の矢印が伸び、緑の○。
// 3 「そのために、ツールに何を書けばよいでしょうか。」ツールの札の上にピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Arrow,
  ClaudeDesk,
  Chip,
  Learner,
  Mark,
  QuestionMark,
  Stage,
  colors,
  progress,
  useBeats,
  useTime,
} from "./lib/kit";

export default function Ask({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 3.6, 4.6, 3.0]);
  const time = useTime();
  return (
    <Stage>
      <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-480 -480)">
          <Learner />
        </g>
      </Appear>
      <Chip
        x={480}
        y={100}
        text="A-1042 は今どこですか"
        color={colors.user}
        solid
        amount={progress(at(0), 0.5, 0.4)}
      />
      <Appear x={1350} y={780} amount={progress(at(0), 0.2, 0.5)}>
        <ClaudeDesk time={time} />
      </Appear>
      <Chip
        x={1010}
        y={700}
        text="get_order_status"
        color={colors.assistant}
        mono
        font={30}
        amount={progress(at(1), 0.2, 0.4)}
      />
      <Arrow
        from={{ x: 1330, y: 560 }}
        to={{ x: 1190, y: 660 }}
        color={colors.assistant}
        draw={progress(at(2), 0.3, 0.6)}
      />
      <Mark x={1230} y={600} kind="ok" amount={progress(at(2), 0.9, 0.3)} />
      <QuestionMark x={1010} y={600} amount={progress(at(3), 0, 0.4)} />
    </Stage>
  );
}
