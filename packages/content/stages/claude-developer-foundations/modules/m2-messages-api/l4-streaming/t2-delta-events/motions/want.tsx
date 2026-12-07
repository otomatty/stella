// 文と動きの対応 (場面 → やりたいこと → 問い)
// 0 「注文サポートが、返品の手順をストリームで受け取っています。」ロボットと、届いたものの札が 3 枚出る。
// 1 「届いたものから、本文の文字を取り出して、画面に出したいと思います。」画面が出て、札から画面へ矢印。
// 2 「どうすればよいでしょうか。」画面の上に「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Robot } from "./lib/art";
import { Appear, Arrow, colors, progress, QuestionMark, Screen, Stage, useBeats } from "./lib/kit";

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats, [4.4, 5.0, 2.0]);
  return (
    <Stage>
      <Appear amount={progress(at(0), 0, 0.5)}>
        <Robot cx={300} bottom={960} size={560} />
      </Appear>
      {[0, 1, 2].map((i) => (
        <Appear key={i} x={600} y={330 + i * 110} amount={progress(at(0), 0.8 + i * 0.5, 0.4)}>
          <rect width={460} height={84} rx={16} fill={colors.gray} />
          <rect width={14} height={84} rx={7} fill={colors.assistant} />
          <rect x={44} y={26} width={250} height={10} rx={5} fill="white" />
          <rect x={44} y={48} width={170} height={10} rx={5} fill="white" />
        </Appear>
      ))}
      <text
        x={830}
        y={300}
        textAnchor="middle"
        fontSize={30}
        fontWeight={600}
        fill={colors.assistant}
        opacity={progress(at(0), 0.6, 0.4)}
      >
        届いたもの
      </text>
      <Screen
        x={1230}
        y={300}
        w={640}
        h={340}
        amount={progress(at(1), 0.3, 0.5)}
        lines={[{ text: "返品の手順は、まず…", n: 99, color: "#B8B8C0" }]}
        frame={progress(at(1), 1.2, 0.3)}
      />
      <Arrow
        from={{ x: 1090, y: 440 }}
        to={{ x: 1200, y: 440 }}
        color={colors.accent}
        draw={progress(at(1), 0.6, 0.5)}
      />
      <QuestionMark x={1550} y={270} amount={progress(at(2), 0, 0.4)} />
    </Stage>
  );
}
