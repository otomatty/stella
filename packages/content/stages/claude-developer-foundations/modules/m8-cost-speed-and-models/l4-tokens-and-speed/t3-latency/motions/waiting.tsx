// 文と動きの対応 (左に利用者、右に Claude と待ちの棒)
// 0 「注文サポートの画面は、返事が出るまで、何も表示しません。」利用者の画面が空のまま。Claude の席が出る。
// 1 「利用者は、画面を見たまま待っています。」画面に「…」。
// 2 「返事が出るまでの待ちを、短くしたいと思います。」長い灰色の棒「いまの待ち」の下に、短い青の棒「短くしたい」。
// 3 「どこを見直せばよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import customer from "../assets/art/customer.png";
import robot from "../assets/art/robot.png";
import { Appear, Art, colors, progress, Question, Stage, useBeats } from "./lib/kit";

export default function Waiting({ beats }: MotionProps) {
  const at = useBeats(beats);
  const show = progress(at(0), 0, 0.5);
  return (
    <Stage>
      <Appear x={330} y={520} amount={show}>
        <Art src={customer} x={0} y={0} size={520} />
      </Appear>
      <Appear x={1560} y={300} amount={progress(at(0), 0.3, 0.5)}>
        <Art src={robot} x={0} y={0} size={340} />
      </Appear>
      <g opacity={progress(at(1), 0, 0.4)}>
        <text x={330} y={620} textAnchor="middle" fontSize={64} fontWeight={700} fill={colors.gray}>
          …
        </text>
      </g>
      <Appear x={0} y={0} amount={progress(at(2), 0, 0.4)}>
        <text x={880} y={590} fontSize={30} fontWeight={600} fill={colors.ink}>
          いまの待ち
        </text>
        <rect x={880} y={610} width={880} height={60} rx={10} fill={colors.gray} />
      </Appear>
      <Appear x={0} y={0} amount={progress(at(2), 0.4, 0.4)}>
        <text x={880} y={730} fontSize={30} fontWeight={600} fill={colors.ink}>
          短くしたい待ち
        </text>
        <rect x={880} y={750} width={400} height={60} rx={10} fill={colors.count} />
      </Appear>
      <Question x={1560} y={560} amount={progress(at(3), 0, 0.4)} />
    </Stage>
  );
}
