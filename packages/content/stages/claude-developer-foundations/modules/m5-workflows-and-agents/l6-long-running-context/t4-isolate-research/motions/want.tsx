// 文と動きの対応 (親の会話と、切り離し先の空の会話)
// 0 「注文サポートで、返品が多い理由を調べます。」親の枠に青の依頼。
// 1 「3 つの倉庫の記録は、どれも長いです。」灰色の記録が 3 つ出る。
// 2 「全部を読むと、会話が記録で埋まります。」3 つを囲み、枠が埋まる。
// 3 「そこで、調べものを会話から切り離したいと思います。」右に空の枠と矢印。
// 4 「どうすればよいでしょうか。」右の枠に疑問の印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Blk, colors, progress, QMark, Stage, useBeats, Win } from "./lib/kit";

const PX = 240;
const CX = 1180;
const W = 560;
const NAMES = ["倉庫 A の記録", "倉庫 B の記録", "倉庫 C の記録"];

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats);
  const ask = progress(at(0), 0, 0.5);
  const rec = (i: number) => progress(at(1), i * 0.25, 0.4);
  const full = progress(at(2), 0, 0.5);
  const apart = progress(at(3), 0, 0.5);
  const link = progress(at(3), 0.3, 0.5);
  const q = progress(at(4), 0, 0.4);
  return (
    <Stage>
      <Win x={PX} y={150} w={W + 40} h={740} title="会話" amount={ask}>
        <Blk
          x={PX + 20}
          y={175}
          w={W}
          h={70}
          lines={["返品の理由を調べる"]}
          fill={colors.blue}
          ink="white"
          amount={ask}
        />
        {NAMES.map((n, i) => (
          <Blk
            key={n}
            x={PX + 20}
            y={265 + i * 205}
            w={W}
            h={190}
            lines={[n, "数千行"]}
            amount={rec(i)}
            focus={full}
          />
        ))}
      </Win>
      <Win
        x={CX}
        y={150}
        w={W + 40}
        h={740}
        title="切り離し先"
        amount={apart}
        stroke={colors.violet}
      />
      <Arrow
        from={{ x: PX + W + 60, y: 520 }}
        to={{ x: CX - 12, y: 520 }}
        amount={link}
        color={colors.violet}
        dashed
      />
      <QMark x={CX + 300} y={520} amount={q} />
    </Stage>
  );
}
