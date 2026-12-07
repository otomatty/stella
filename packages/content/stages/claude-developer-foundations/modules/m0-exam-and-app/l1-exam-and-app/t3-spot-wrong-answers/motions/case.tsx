// 文と動きの対応 (雨の日に床がぬれる)
// 0 「窓の下の床が、雨の日にぬれます。」窓、雨、床の水たまり。
// 1 「窓のすき間から水が入るのを、確かめました。」すき間をピンクの枠で囲み、「すき間」の札。
// 2 「床をぬらさないようにしたいと思います。」右に「床がぬれない」の札。
// 3 「窓は今までどおり開け閉めしたいです。」右に「窓を開け閉めする」の札。
// 4 「どの対応を選べばよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, Chip, colors, QuestionMark, Ring, Txt } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Case({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 4.0, 3.4, 3.4, 2.4]);
  const rain = progress(at(0), 0, 0.5);
  const puddle = progress(at(0), 0.6, 1.2);
  return (
    <Stage>
      <rect x={160} y={860} width={940} height={30} rx={10} fill={colors.gray} />
      <rect x={300} y={250} width={660} height={500} rx={12} fill={colors.soft} />
      <Appear x={630} y={500} amount={progress(at(0), 0, 0.5)}>
        <rect
          x={-190}
          y={-180}
          width={380}
          height={360}
          rx={10}
          fill="#EAF1FF"
          stroke={colors.blue}
          strokeWidth={14}
        />
        <path d="M 0 -180 L 0 180 M -190 0 L 190 0" stroke={colors.blue} strokeWidth={8} />
        <rect
          x={-186}
          y={170}
          width={70}
          height={10}
          rx={5}
          fill={colors.accent}
          opacity={progress(at(1), 0, 0.4)}
        />
      </Appear>
      <g opacity={rain} stroke={colors.blue} strokeWidth={6} strokeLinecap="round">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path key={i} d={`M ${340 + i * 90} 180 l -22 50`} />
        ))}
      </g>
      <ellipse
        cx={630}
        cy={840}
        rx={30 + puddle * 190}
        ry={6 + puddle * 14}
        fill={colors.blue}
        opacity={0.55 * puddle}
      />
      <Ring x={470} y={680} w={110} h={40} amount={progress(at(1), 0, 0.3)} />
      <Chip
        x={470}
        y={780}
        text="すき間"
        font={36}
        color={colors.accent}
        solid
        amount={progress(at(1), 0.3, 0.4)}
      />
      <Card x={1500} y={330} w={560} h={130} amount={progress(at(2), 0, 0.4)} color={colors.blue}>
        <Txt y={14} size={46}>
          床がぬれない
        </Txt>
      </Card>
      <Card x={1500} y={510} w={560} h={130} amount={progress(at(3), 0, 0.4)} color={colors.violet}>
        <Txt y={14} size={46}>
          窓を開け閉めする
        </Txt>
      </Card>
      <QuestionMark x={1500} y={800} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
