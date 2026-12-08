// 文と動きの対応 (失敗した方法が積まれた枠)
// 0 「会話には、失敗した 2 回の方法が残っています。」枠に依頼、失敗した方法 1・2 (✕)。
// 1 「3 回目の修正も、それを読み直してから始まります。」青の修正 3 から、方法 1・2 へ矢印。
// 2 「直すほど、失敗した方法も増えていきます。」点線の方法 3 が加わる。
// 3 「そのため、3 回目の修正は積みません。」修正 3 に ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Blk, colors, Mark, progress, Stage, useBeats, Win } from "./lib/kit";

const X = 520;
const W = 800;

export default function Why({ beats }: MotionProps) {
  const at = useBeats(beats);
  const old = (i: number) => progress(at(0), i * 0.4, 0.4);
  const third = progress(at(1), 0, 0.4);
  const read = progress(at(1), 0.4, 0.5);
  const more = progress(at(2), 0, 0.5);
  const stop = progress(at(3), 0, 0.4);
  return (
    <Stage>
      <Win x={X} y={150} w={W + 40} h={740} title="会話">
        <Blk
          x={X + 20}
          y={175}
          w={W}
          h={70}
          lines={["日別の返品件数を集計"]}
          fill={colors.blue}
          ink="white"
          amount={old(0)}
        />
        <Blk
          x={X + 20}
          y={265}
          w={W}
          h={90}
          lines={["失敗した方法 1"]}
          amount={old(1)}
          focus={read}
        />
        <Blk
          x={X + 20}
          y={375}
          w={W}
          h={90}
          lines={["失敗した方法 2"]}
          amount={old(2)}
          focus={read}
        />
        <Mark kind="ng" x={X + W - 20} y={310} amount={old(1)} />
        <Mark kind="ng" x={X + W - 20} y={420} amount={old(2)} />
        <Blk
          x={X + 20}
          y={485}
          w={W}
          h={90}
          lines={["失敗した方法 3"]}
          fill="white"
          ink={colors.mute}
          stroke={colors.mute}
          dashed
          amount={more}
        />
        <Blk
          x={X + 20}
          y={730}
          w={W}
          h={90}
          lines={["3 回目の修正"]}
          fill={colors.blue}
          ink="white"
          amount={third}
        />
        <Mark kind="ng" x={X + W - 20} y={775} amount={stop} />
      </Win>
      <Arrow
        from={{ x: X + 60, y: 715 }}
        to={{ x: X + 60, y: 480 }}
        amount={read}
        color={colors.blue}
      />
    </Stage>
  );
}
