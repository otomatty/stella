// 文と動きの対応 (場面 → やりたいこと → 問い)
// 0 「注文サポートで、返品の案内が、途中までしか表示されませんでした。」画面に文字が途中まで出て「途中で止まった」の札。
// 1 「通信の記録を見ると、HTTP ステータスは 200 です。」記録の札が出る。
// 2 「200 なら、最後まで成功したと思えます。」記録の札に丸。
// 3 「それでも、途中で何が起きたのかを、調べたいと思います。」画面にピンクの枠。
// 4 「どこを見ればよいでしょうか。」「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Chip,
  colors,
  MONO,
  progress,
  QuestionMark,
  Ring,
  Screen,
  Stage,
  useBeats,
} from "./lib/kit";

export default function Ask({ beats }: MotionProps) {
  const at = useBeats(beats, [5.0, 4.0, 3.4, 4.6, 2.0]);
  const n = 22 * progress(at(0), 0.6, 2.4);
  return (
    <Stage>
      <Screen
        x={180}
        y={250}
        w={960}
        h={380}
        font={40}
        amount={progress(at(0), 0, 0.5)}
        title="返品の案内"
        lines={[
          { text: "返品の手順は、まず注文番号を", n },
          { text: "確認して、申", n: n - 14 },
        ]}
        note="途中で止まった"
        noteColor={colors.accent}
        noteAmount={progress(at(0), 3.0, 0.4)}
        frame={progress(at(3), 0.4, 0.3)}
      />
      <Appear x={1330} y={290} amount={progress(at(1), 0.2, 0.4)}>
        <rect width={500} height={230} rx={20} fill={colors.gray} />
        <text x={250} y={70} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.ink}>
          通信の記録
        </text>
        <text
          x={250}
          y={165}
          textAnchor="middle"
          fontSize={78}
          fontWeight={700}
          fontFamily={MONO}
          fill={colors.ink}
        >
          HTTP 200
        </text>
      </Appear>
      <Ring x={1830} y={290} r={30} amount={progress(at(2), 0.2, 0.3)} />
      <Chip
        x={1580}
        y={600}
        text="成功のはず"
        color={colors.ok}
        amount={progress(at(2), 0.3, 0.4)}
      />
      <QuestionMark x={1580} y={820} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
