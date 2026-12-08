// 文と動きの対応 (場面 → やりたいこと → 問い)
// 0 「利用者が、注文サポートに返品の手順を尋ねました。」利用者と画面が出て、画面に問い合わせが出る。
// 1 「返品の手順は長く、Claude が書き終えるまで時間がかかります。」ロボットが出て、書いた文字の欠片が順に並ぶ。
// 2 「その間、利用者の画面は空のままです。」画面に「空のまま」の札。
// 3 「書けたところから、画面に出したいと思います。」欠片から画面へ矢印、画面にピンクの枠。
// 4 「どうすればよいでしょうか。」画面の上に「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Customer, Robot } from "./lib/art";
import {
  Appear,
  Arrow,
  Chip,
  colors,
  Piece,
  PIECES,
  progress,
  QuestionMark,
  Screen,
  Stage,
  useBeats,
} from "./lib/kit";

const SPOTS = [
  [1340, 380],
  [1480, 380],
  [1340, 460],
  [1592, 460],
  [1340, 540],
] as const;

export default function Ask({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 4.6, 3.0, 3.6, 2.0]);
  return (
    <Stage>
      <Appear amount={progress(at(0), 0, 0.5)}>
        <Customer cx={300} bottom={990} size={640} />
      </Appear>
      <Screen
        x={560}
        y={380}
        w={680}
        h={340}
        amount={progress(at(0), 0.2, 0.5)}
        lines={[{ text: "返品の手順は？", n: 99 * progress(at(0), 0.8, 0.5), color: colors.user }]}
        note="空のまま"
        noteColor={colors.accent}
        noteAmount={progress(at(2), 0, 0.4)}
        frame={progress(at(3), 0.9, 0.3)}
      />
      <Appear x={1620} amount={progress(at(1), 0, 0.5)}>
        <Robot cx={0} bottom={990} size={520} />
      </Appear>
      {PIECES.map((p, i) => (
        <Piece
          key={p}
          x={SPOTS[i][0]}
          y={SPOTS[i][1]}
          text={p}
          font={28}
          color={colors.assistant}
          amount={progress(at(1), 0.9 + i * 0.45, 0.35)}
        />
      ))}
      <Arrow
        from={{ x: 1320, y: 560 }}
        to={{ x: 1260, y: 600 }}
        color={colors.accent}
        draw={progress(at(3), 0.2, 0.5)}
      />
      <Chip
        x={900}
        y={330}
        text="書けたところから"
        color={colors.accent}
        amount={progress(at(3), 0.4, 0.4)}
      />
      <QuestionMark x={1170} y={340} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
