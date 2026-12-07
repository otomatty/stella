// 文と動きの対応 (左に利用者、中央に入力の札、右に Claude)
// 0 「注文サポートの問い合わせに、返品規約の資料を付けて送っています。」利用者・問い合わせと資料の札・Claude が出て、矢印が Claude へ伸びる。
// 1 「入力の大きさは、費用や制限に関わります。」札の上に「費用」「制限」の札。
// 2 「送る前に、入力の大きさを知りたいと思います。」札の下に青い括りと「入力の大きさ」の札。
// 3 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import robot from "../assets/art/robot.png";
import customer from "../assets/art/customer.png";
import { Appear, Arrow, Art, Chip, colors, progress, Question, Stage, useBeats } from "./lib/kit";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats);
  const show = progress(at(0), 0, 0.5);
  return (
    <Stage>
      <Appear x={300} y={500} amount={show}>
        <Art src={customer} x={0} y={0} size={460} />
      </Appear>
      <Appear x={1560} y={500} amount={show}>
        <Art src={robot} x={0} y={0} size={400} />
      </Appear>
      <Chip
        x={860}
        y={420}
        lines={["問い合わせ"]}
        fill={colors.gray}
        color={colors.ink}
        w={340}
        amount={show}
      />
      <Chip
        x={860}
        y={530}
        lines={["返品規約の資料"]}
        fill={colors.input}
        w={340}
        amount={progress(at(0), 0.2, 0.4)}
      />
      <Arrow
        from={{ x: 1060, y: 480 }}
        to={{ x: 1340, y: 480 }}
        amount={progress(at(0), 0.6, 0.6)}
      />
      <Chip
        x={760}
        y={300}
        lines={["費用"]}
        fill="white"
        color={colors.ink}
        stroke={colors.gray}
        amount={progress(at(1), 0, 0.4)}
      />
      <Chip
        x={960}
        y={300}
        lines={["制限"]}
        fill="white"
        color={colors.ink}
        stroke={colors.gray}
        amount={progress(at(1), 0.3, 0.4)}
      />
      <g opacity={progress(at(2), 0, 0.4)}>
        <path
          d="M 690 625 V 650 H 1030 V 625"
          fill="none"
          stroke={colors.count}
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <Chip
        x={860}
        y={730}
        lines={["入力の大きさ"]}
        fill={colors.count}
        amount={progress(at(2), 0.2, 0.4)}
      />
      <Question x={860} y={190} amount={progress(at(3), 0, 0.4)} />
    </Stage>
  );
}
