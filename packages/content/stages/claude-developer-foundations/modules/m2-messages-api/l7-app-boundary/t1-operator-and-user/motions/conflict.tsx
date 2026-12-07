// 文と動きの対応 (左に利用者、真ん中に 2 枚の札、右に Claude の席)
// 0 「注文サポートの利用者が、届く日を予想でいいから教えてほしいと頼みました。」利用者が出て、スマホに青い吹き出し。青い札が出る。
// 1 「アプリを作った人は、届く日が分からなければ、窓口を案内すると決めています。」紫の札 (アプリの方針) が出る。
// 2 「利用者の頼みと、アプリを作った人の方針が、食い違っています。」2 枚の札の間に ≠。
// 3 「Claude は、どちらに従うでしょうか。」Claude の席にピンクの「?」。
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, colors, QuestionMark } from "./lib/parts";
import { ClaudeDesk, Learner, TABLE_Y } from "./lib/people";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Conflict({ beats }: MotionProps) {
  const at = useBeats(beats);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-480 -480)">
          <Learner ask={progress(at(0), 0.3, 0.4)} />
        </g>
      </Appear>
      <Appear x={1350} y={TABLE_Y} amount={progress(at(0), 0.2, 0.5)}>
        <ClaudeDesk time={time} />
      </Appear>
      <Card
        x={1045}
        y={330}
        w={350}
        color={colors.user}
        label="利用者の頼み"
        font={26}
        lines={["予想でいいので", "届く日を教えて"]}
        amount={progress(at(0), 0.8, 0.4)}
      />
      <Card
        x={1045}
        y={640}
        w={350}
        color={colors.system}
        label="アプリの方針"
        font={26}
        lines={["届く日が分からなければ", "窓口を案内する"]}
        amount={progress(at(1), 0, 0.4)}
        frame={0}
      />
      <Appear x={1045} y={510} amount={progress(at(2), 0, 0.4)}>
        <text textAnchor="middle" y={26} fontSize={80} fontWeight={700} fill={colors.accent}>
          ≠
        </text>
      </Appear>
      <QuestionMark x={1500} y={190} amount={progress(at(3), 0, 0.4)} />
    </Stage>
  );
}
