// 文と動きの対応 (左に利用者、右に Claude の席。机の上にツールの札)
// 0 「利用者が、注文の状況を尋ねました。」利用者と Claude の席が出て、青い吹き出しに問い合わせ。机にツールの札 (灰色)。
// 1 「Claude は、ツールを呼ばずに、推測で答えました。」紫の点線の吹き出し「たぶん届いています」。
// 2 「ツールで調べてから、答えてほしいと思います。」吹き出しが薄くなり、Claude からツールへ紫の矢印と緑の○。
// 3 「そのために、リクエストで何を指定すればよいでしょうか。」ツールの札の上にピンクの「?」。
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
  const at = useBeats(beats, [2.8, 3.4, 3.4, 3.6]);
  const time = useTime();
  const guess = progress(at(1), 0.3, 0.4) * (1 - 0.7 * progress(at(2), 0, 0.4));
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
        color={colors.muted}
        mono
        font={30}
        amount={progress(at(0), 0.8, 0.4)}
      />
      <Chip
        x={1500}
        y={170}
        text="たぶん届いています"
        color={colors.assistant}
        dashed
        font={30}
        amount={guess}
      />
      <Arrow
        from={{ x: 1330, y: 560 }}
        to={{ x: 1190, y: 660 }}
        color={colors.assistant}
        draw={progress(at(2), 0.4, 0.6)}
      />
      <Mark x={1230} y={600} kind="ok" amount={progress(at(2), 1.0, 0.3)} />
      <QuestionMark x={1010} y={600} amount={progress(at(3), 0, 0.4)} />
    </Stage>
  );
}
