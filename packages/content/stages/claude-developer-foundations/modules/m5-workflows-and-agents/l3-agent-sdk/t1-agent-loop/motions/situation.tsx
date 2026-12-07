// 文と動きの対応 (左にロボットの机と問い合わせ、右にループ)
// 0 「第 4 章で、ツールを実行して結果を返すループを、自分で書きました。」ロボットが出て、右に青い 3 つの札と矢印が順に出る。
// 1 「注文サポートでは、届かない荷物の調査に、このループを使っています。」左上に問い合わせの札が出て、ロボットへ矢印。
// 2 「ループを回しているのは、アプリです。」青い枠と「アプリが回す」の字が出る。
// 3 「この回す部分を、書かずに任せたいと思います。」枠がピンクの破線になる。
// 4 「どうすればよいでしょうか。」ピンクの「?」が出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { LoopDiagram } from "./lib/loop";
import { Chip, colors, Line, QuestionMark, Robot } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 3.8, 2.4, 2.8, 1.6]);
  const chips = [0, 1, 2].map((i) => progress(at(0), 0.8 + i * 0.5, 0.4));
  return (
    <Stage>
      <Appear x={0} y={0} amount={progress(at(0), 0, 0.5)}>
        <Robot x={420} y={620} size={520} />
        <rect x={150} y={860} width={540} height={26} rx={13} fill={colors.gray} />
      </Appear>
      <Appear x={420} y={230} amount={progress(at(1), 0, 0.4)}>
        <rect
          x={-210}
          y={-60}
          width={420}
          height={120}
          rx={18}
          fill="white"
          stroke={colors.ink}
          strokeWidth={5}
        />
        <text y={-6} textAnchor="middle" fontSize={32} fontWeight={700} fill={colors.ink}>
          注文 O-42
        </text>
        <text y={36} textAnchor="middle" fontSize={28} fill={colors.ink}>
          荷物が届かない
        </text>
      </Appear>
      <Line
        from={{ x: 420, y: 300 }}
        to={{ x: 420, y: 400 }}
        color={colors.claude}
        draw={progress(at(1), 0.5, 0.5)}
      />
      <LoopDiagram
        color={colors.app}
        chips={chips}
        loopBack={progress(at(0), 2.4, 0.4)}
        frame={progress(at(2), 0, 0.4)}
        frameLabel="アプリが回す"
        dashed={progress(at(3), 0, 0.4)}
      />
      <Chip
        x={420}
        y={960}
        text="Claude"
        color={colors.claude}
        solid
        font={30}
        amount={progress(at(0), 0.2, 0.4)}
      />
      <QuestionMark x={1460} y={450} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
