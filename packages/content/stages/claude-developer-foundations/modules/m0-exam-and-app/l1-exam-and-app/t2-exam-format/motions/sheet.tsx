// 文と動きの対応 (本番の問題の形)
// 0 「本番の問題は、アプリで起きたことと、直したいことから始まります。」青い「場面」の帯。
// 1 「その下に、問いと、いくつかの対応の選択肢が並びます。」「問い」の帯と A〜D の選択肢。
// 2 「選ぶ解答の数は、問題ごとに書かれています。」選択肢をピンクの枠で囲む。
// 3 「だから、場面の条件に合うかどうかを見て選びます。」場面の帯をピンクの枠で囲み、選択肢へ矢印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Card, colors, Lines, Ring, Txt } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Sheet({ beats }: MotionProps) {
  const at = useBeats(beats, [4.6, 4.0, 3.4, 3.8]);
  const scene = progress(at(0), 0, 0.5);
  const ask = progress(at(1), 0, 0.5);
  const ring2 = progress(at(2), 0, 0.3) * (1 - progress(at(3), 0, 0.3));
  const ring3 = progress(at(3), 0, 0.3);
  return (
    <Stage>
      <Card x={960} y={500} w={1500} h={720} color={colors.gray} />
      <Appear x={960} y={300} amount={scene}>
        <rect x={-690} y={-100} width={1380} height={200} rx={18} fill={colors.blue} />
        <Txt x={-650} y={-40} size={34} color="white" anchor="start">
          場面
        </Txt>
        <Txt x={-650} y={30} size={44} color="white" anchor="start">
          アプリで起きたこと。直したいこと。
        </Txt>
      </Appear>
      <Appear x={960} y={470} amount={ask}>
        <rect x={-690} y={-50} width={1380} height={100} rx={18} fill={colors.soft} />
        <Txt x={-650} y={14} size={44} anchor="start">
          問い　最も適切な対応は、どれですか。
        </Txt>
      </Appear>
      {["A", "B", "C", "D"].map((id, i) => (
        <Appear key={id} x={420 + i * 360} y={680} amount={progress(at(1), 0.6 + i * 0.3, 0.4)}>
          <rect
            x={-165}
            y={-70}
            width={330}
            height={140}
            rx={18}
            fill="white"
            stroke={colors.violet}
            strokeWidth={4}
          />
          <circle cx={-110} r={26} fill={colors.violet} />
          <Txt x={-110} y={11} size={32} color="white">
            {id}
          </Txt>
          <Lines lines={["選ぶ解答の", "数は問題ごと"]} x={30} size={32} />
        </Appear>
      ))}
      <Ring x={960} y={300} w={1380} h={200} amount={ring3} />
      <g opacity={ring2}>
        <rect
          x={240}
          y={590}
          width={1440}
          height={180}
          rx={24}
          fill="none"
          stroke={colors.accent}
          strokeWidth={6}
        />
      </g>
      <Arrow from={{ x: 960, y: 420 }} to={{ x: 960, y: 560 }} color={colors.accent} draw={ring3} />
    </Stage>
  );
}
