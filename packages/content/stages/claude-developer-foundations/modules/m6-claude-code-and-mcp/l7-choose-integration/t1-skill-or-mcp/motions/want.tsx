// 文と動きの対応 (左にロボット、中央に二つの札、右に疑問の枠)
// 0 「注文サポートの Claude に、返品の相談へ答えさせています。」ロボットが出る。
// 1 「返品の受け付けは、いつも同じ手順で進めます。」紫の札「返品の手順」が出る。
// 2 「注文の配送状況は、問い合わせのたびに変わります。」青の札「注文の配送状況」が出る。
// 3 「この二つを、Claude に足したいと思います。」二つの札からロボットへ矢印が伸びる。
// 4 「どの仕組みで足せばよいでしょうか。」右に破線の枠と ? が出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Arrow, Ask, Card, colors, progress, Robot, Stage, useBeats } from "./lib/kit";

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Robot x={380} y={560} size={460} amount={progress(at(0), 0, 0.5)} />
      <Appear x={0} y={0} amount={progress(at(0), 0.2, 0.4)}>
        <text
          x={380}
          y={820}
          textAnchor="middle"
          fontSize={32}
          fontWeight={600}
          fill={colors.muted}
        >
          Claude
        </text>
      </Appear>
      <Card
        x={1010}
        y={400}
        w={520}
        h={170}
        lines={["返品の手順", "いつも同じ"]}
        fill={colors.soft}
        stroke={colors.skill}
        amount={progress(at(1), 0, 0.45)}
      />
      <Card
        x={1010}
        y={680}
        w={520}
        h={170}
        lines={["注文の配送状況", "問い合わせのたびに変わる"]}
        fill={colors.soft}
        stroke={colors.mcp}
        amount={progress(at(2), 0, 0.45)}
      />
      <Arrow x1={740} y1={430} x2={620} y2={520} amount={progress(at(3), 0, 0.5)} />
      <Arrow x1={740} y1={650} x2={620} y2={600} amount={progress(at(3), 0.15, 0.5)} />
      <Ask
        x={1600}
        y={400}
        w={400}
        h={170}
        amount={progress(at(4), 0, 0.4)}
        mark={progress(at(4), 0.3, 0.4)}
      />
      <Ask
        x={1600}
        y={680}
        w={400}
        h={170}
        amount={progress(at(4), 0.15, 0.4)}
        mark={progress(at(4), 0.45, 0.4)}
      />
    </Stage>
  );
}
