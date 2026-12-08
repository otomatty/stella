// 文と動きの対応 (得るものと払うものを並べる)
// 0 「切り離すと、親の枠は守れます。」左に「得る」の札、親の枠が軽い。
// 1 「ただし、調査担当も、自分でリクエストを送ります。」右に「払う」と、調査担当が送る矢印。
// 2 「その分、トークンと時間が余分にかかります。」「トークン」「時間」の札。
// 3 「長い出力が出る調べものに、使います。」「長い出力」の札を囲み ○。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Blk, colors, Mark, progress, Stage, useBeats } from "./lib/kit";

export default function Cost({ beats }: MotionProps) {
  const at = useBeats(beats);
  const gain = progress(at(0), 0, 0.5);
  const pay = progress(at(1), 0, 0.5);
  const send = progress(at(1), 0.4, 0.5);
  const tok = progress(at(2), 0, 0.4);
  const time = progress(at(2), 0.3, 0.4);
  const use = progress(at(3), 0, 0.4);
  return (
    <Stage>
      <Blk
        x={160}
        y={180}
        w={600}
        h={100}
        lines={["得るもの"]}
        fill={colors.blue}
        ink="white"
        amount={gain}
      />
      <Blk x={160} y={320} w={600} h={110} lines={["親の枠が軽い"]} amount={gain} />
      <Blk
        x={1160}
        y={180}
        w={600}
        h={100}
        lines={["払うもの"]}
        fill={colors.violet}
        ink="white"
        amount={pay}
      />
      <Blk x={1160} y={320} w={600} h={110} lines={["調査担当の依頼"]} amount={pay} />
      <Arrow
        from={{ x: 1460, y: 440 }}
        to={{ x: 1460, y: 540 }}
        amount={send}
        color={colors.violet}
      />
      <Blk x={1160} y={550} w={290} h={90} lines={["トークン"]} amount={tok} />
      <Blk x={1470} y={550} w={290} h={90} lines={["時間"]} amount={time} />
      <Blk
        x={160}
        y={720}
        w={600}
        h={100}
        lines={["長い出力が出る調べもの"]}
        fill={colors.soft}
        amount={use}
        focus={use}
      />
      <Mark kind="ok" x={830} y={770} amount={use} />
    </Stage>
  );
}
