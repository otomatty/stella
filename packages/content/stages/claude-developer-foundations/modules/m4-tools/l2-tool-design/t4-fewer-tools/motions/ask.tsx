// 文と動きの対応 (左に利用者、右に Claude の席。机の上に作業の札が縦に並ぶ)
// 0 「利用者が、注文の返品を頼みました。」利用者と Claude の席が出て、青い吹き出しに「A-1042 を返品したいです」。
// 1 「Claude は、注文を探し、返品できるか確かめます。」机の上に作業の札 2 枚 (注文を探す・返品できるか確かめる)。
// 2 「返品の受付まで、ツールで進めたいと思います。」3 枚目の札 (返品を受け付ける) が出て、3 枚が紫の枠でつながる。
// 3 「ツールは、どのように用意すればよいでしょうか。」札の上にピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Arrow,
  ClaudeDesk,
  Chip,
  Learner,
  QuestionMark,
  Stage,
  colors,
  progress,
  useBeats,
  useTime,
} from "./lib/kit";

const steps = ["注文を探す", "返品できるか確かめる", "返品を受け付ける"];

export default function Ask({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 3.6, 3.6, 3.6]);
  const time = useTime();
  const shown = [progress(at(1), 0.3, 0.4), progress(at(1), 1.4, 0.4), progress(at(2), 0.2, 0.4)];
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
        text="A-1042 を返品したいです"
        color={colors.user}
        solid
        amount={progress(at(0), 0.5, 0.4)}
      />
      <Appear x={1350} y={780} amount={progress(at(0), 0.2, 0.5)}>
        <ClaudeDesk time={time} />
      </Appear>
      {steps.map((text, i) => (
        <Chip
          key={text}
          x={1010}
          y={420 + i * 105}
          text={text}
          color={colors.assistant}
          font={28}
          amount={shown[i]}
        />
      ))}
      <Arrow
        from={{ x: 1010, y: 470 }}
        to={{ x: 1010, y: 505 }}
        color={colors.assistant}
        draw={progress(at(2), 0.5, 0.3)}
        width={4}
      />
      <Arrow
        from={{ x: 1010, y: 575 }}
        to={{ x: 1010, y: 610 }}
        color={colors.assistant}
        draw={progress(at(2), 0.7, 0.3)}
        width={4}
      />
      <QuestionMark x={1010} y={380} amount={progress(at(3), 0, 0.4)} size={120} />
    </Stage>
  );
}
