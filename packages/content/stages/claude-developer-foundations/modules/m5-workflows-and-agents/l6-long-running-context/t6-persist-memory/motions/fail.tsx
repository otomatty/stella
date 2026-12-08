// 文と動きの対応 (前日の会話と、翌朝の新しい会話)
// 0 「注文サポートで、20 件の資料を照合しています。」左の枠に青の「資料 20 件を照合」。
// 1 「照合は 1 日で終わらず、翌朝、新しい会話で続けます。」右に新しい枠と矢印、青の「照合を続ける」。
// 2 「しかし、どの資料まで確認したか、分かりません。」右に点線の「確認済みの範囲」と ✕。
// 3 「そこで、照合の状態を、会話の外に残したいと思います。」下に紫の点線の「会話の外」。
// 4 「どうすればよいでしょうか。」疑問の印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Blk, colors, Mark, progress, QMark, Stage, useBeats, Win } from "./lib/kit";

const LX = 140;
const RX = 1100;
const W = 580;

export default function Fail({ beats }: MotionProps) {
  const at = useBeats(beats);
  const day1 = progress(at(0), 0, 0.5);
  const day2 = progress(at(1), 0, 0.5);
  const link = progress(at(1), 0.3, 0.5);
  const lost = progress(at(2), 0, 0.5);
  const outside = progress(at(3), 0, 0.5);
  const q = progress(at(4), 0, 0.4);
  return (
    <Stage>
      <Win x={LX} y={150} w={W + 40} h={540} title="前日の会話" amount={day1}>
        <Blk
          x={LX + 20}
          y={175}
          w={W}
          h={90}
          lines={["資料 20 件を照合"]}
          fill={colors.blue}
          ink="white"
          amount={day1}
        />
        <Blk x={LX + 20} y={285} w={W} h={90} lines={["資料 1〜20 は済み"]} amount={day1} />
      </Win>
      <Arrow
        from={{ x: LX + W + 60, y: 420 }}
        to={{ x: RX - 20, y: 420 }}
        amount={link}
        color={colors.blue}
      />
      <Win x={RX} y={150} w={W + 40} h={540} title="翌朝の新しい会話" amount={day2}>
        <Blk
          x={RX + 20}
          y={175}
          w={W}
          h={90}
          lines={["照合を続ける"]}
          fill={colors.blue}
          ink="white"
          amount={day2}
        />
        <Blk
          x={RX + 20}
          y={285}
          w={W}
          h={90}
          lines={["確認済みの範囲"]}
          fill="white"
          ink={colors.mute}
          stroke={colors.mute}
          dashed
          amount={lost}
        />
        <Mark kind="ng" x={RX + W - 40} y={330} amount={lost} />
      </Win>
      <Blk
        x={560}
        y={780}
        w={800}
        h={100}
        lines={["会話の外"]}
        fill="white"
        ink={colors.violet}
        stroke={colors.violet}
        dashed
        amount={outside}
      />
      <QMark x={1470} y={830} amount={q} />
    </Stage>
  );
}
