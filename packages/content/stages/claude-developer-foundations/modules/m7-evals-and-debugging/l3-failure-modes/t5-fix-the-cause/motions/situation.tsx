// 文と動きの対応 (場面 → やりたいこと → 問い)
// 0 「在庫の問い合わせに、案内が空で返ってきました。」Claude と、空の点線の案内の札。
// 1 「いまは、空のたびに、同じ内容で送り直しています。」灰色の「送り直す」の札と矢印。
// 2 「max_tokens を増やしても、空欄は再現します。」「max_tokens を増やす」の札に ✕。
// 3 「原因のある場所を直して、空欄を防ぎたいと思います。」ピンクの枠で、直す場所を示す空の札。
// 4 「どこを見ればよいでしょうか。」疑問の印。
import robot from "../assets/art/robot.png";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Arrow,
  Art,
  Box,
  colors,
  Cross,
  progress,
  Question,
  Stage,
  useBeats,
} from "./lib/kit";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Appear x={420} y={600} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-420 -600)">
          <Art src={robot} x={160} y={350} size={520} />
        </g>
      </Appear>
      <Box
        x={760}
        y={200}
        w={640}
        h={140}
        lines={["案内: (空)"]}
        font={40}
        stroke={colors.violet}
        color={colors.violet}
        dashed
        amount={progress(at(0), 0.3, 0.4)}
      />
      <Arrow x1={1080} y1={350} x2={1080} y2={440} amount={progress(at(1), 0, 0.4)} />
      <Box
        x={760}
        y={450}
        w={640}
        h={120}
        lines={["同じ内容で送り直す"]}
        font={38}
        amount={progress(at(1), 0.2, 0.4)}
      />
      <Box
        x={760}
        y={620}
        w={640}
        h={120}
        lines={["max_tokens を増やす"]}
        font={38}
        mono
        amount={progress(at(2), 0, 0.4)}
      />
      <Cross x={1480} y={680} amount={progress(at(2), 0.4, 0.3)} size={30} />
      <Box
        x={1500}
        y={300}
        w={340}
        h={140}
        lines={["原因の場所 ?"]}
        font={34}
        dashed
        stroke={colors.accent}
        amount={progress(at(3), 0, 0.4)}
        focus={progress(at(3), 0.2, 0.3)}
      />
      <Question x={1670} y={760} amount={progress(at(4), 0, 0.4)} size={140} />
    </Stage>
  );
}
