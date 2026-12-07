// 文と動きの対応 (場面 → やりたいこと → 問い)
// 0 「配送記録から、配送番号と状態を抜き出して、集計します。」配送記録の札と Claude。
// 1 「集計処理は、deliveryId と status という項目名で読みます。」右に集計処理の札と、青い 2 つの項目名の札。
// 2 「ところが、応答の形が、毎回そろうとは限りません。」Claude と集計処理の間に、形の違う札が 3 枚。
// 3 「どの応答でも、集計処理が読める形にしたいと思います。」3 枚の札を囲む。
// 4 「どうすればよいでしょうか。」疑問の印。
import robot from "../assets/art/robot.png";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Art, Box, colors, Pill, progress, Question, Stage, useBeats } from "./lib/kit";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats);
  const shapes = [
    { y: 300, w: 300, text: '{"id": …}' },
    { y: 420, w: 360, text: "確認しました。{…}" },
    { y: 540, w: 300, text: '{"state": …}' },
  ];
  return (
    <Stage>
      <Box
        x={90}
        y={200}
        w={420}
        h={130}
        lines={["配送記録"]}
        font={40}
        amount={progress(at(0), 0, 0.4)}
      />
      <Appear x={300} y={640} amount={progress(at(0), 0.2, 0.5)}>
        <g transform="translate(-300 -640)">
          <Art src={robot} x={60} y={400} size={480} />
        </g>
      </Appear>
      <Box
        x={1290}
        y={200}
        w={540}
        h={130}
        lines={["集計処理"]}
        font={40}
        stroke={colors.violet}
        color={colors.violet}
        amount={progress(at(1), 0, 0.4)}
      />
      <Pill
        x={1480}
        y={420}
        text="deliveryId"
        fill={colors.blue}
        font={38}
        mono
        amount={progress(at(1), 0.3, 0.4)}
      />
      <Pill
        x={1480}
        y={520}
        text="status"
        fill={colors.blue}
        font={38}
        mono
        amount={progress(at(1), 0.6, 0.4)}
      />
      {shapes.map((s, i) => (
        <Box
          key={s.text}
          x={640}
          y={s.y}
          w={s.w + 100}
          h={90}
          lines={[s.text]}
          font={32}
          mono
          amount={progress(at(2), i * 0.4, 0.4)}
          focus={progress(at(3), 0.1, 0.3)}
        />
      ))}
      <Question x={960} y={900} amount={progress(at(4), 0, 0.4)} size={130} />
    </Stage>
  );
}
