// 文と動きの対応 (左に評価のセットの 20 マス、右に条件の札と結果)
// 0 「直したら、同じ 20 件を、同じ採点で実行し直します。」20 マス (S04・S09・S16 が赤) と、「同じ 20 件」「同じ採点」の札が出る。
// 1 「S04 は、合格になりました。」S04 が赤から緑へ。ピンクの枠で囲み、「合格 17 / 20」が「合格 18 / 20」に替わる。
// 2 「前に通っていた 17 件を、あらためて見ます。」前に通っていた 17 マスをピンクの枠で囲む。
// 3 「17 件がいまも通るなら、ほかは壊れていません。」「前の 17 件」の札と緑の ✓ が出る。
// 4 「S09 と S16 は、原因が別なので、次に直します。」17 マスの枠を外し、S09・S16 をピンクの枠で囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, Check, colors, Grid } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const GRID = { x: 110, y: 270 };
const X = 1080;
const W = 720;

export default function Rerun({ beats }: MotionProps) {
  const at = useBeats(beats);
  const fixed = progress(at(1), 0, 0.5);
  const frame = progress(at(2), 0, 0.4) * (1 - progress(at(4), 0, 0.3));
  const ring = Math.max(
    progress(at(1), 0.3, 0.4) * (1 - progress(at(2), 0, 0.3)),
    progress(at(4), 0.2, 0.4),
  );
  const ringCells = at(4) > 0 ? [8, 15] : [3];
  return (
    <Stage>
      <Grid
        x={GRID.x}
        y={GRID.y}
        amount={progress(at(0), 0, 0.5)}
        fixed={fixed}
        frame={frame}
        ring={ringCells}
        ringAmount={ring}
      />
      <Card
        x={X}
        y={250}
        w={W}
        h={110}
        lines={["同じ 20 件"]}
        tag="評価のセット"
        tagColor={colors.ink}
        amount={progress(at(0), 0.4, 0.4)}
      />
      <Card
        x={X}
        y={440}
        w={W}
        h={110}
        lines={["同じ採点"]}
        tag="採点"
        tagColor={colors.ink}
        amount={progress(at(0), 0.7, 0.4)}
      />
      <Appear x={X + W / 2} y={700} amount={progress(at(0), 1, 0.4)}>
        <g opacity={1 - fixed}>
          <text textAnchor="middle" fontSize={64} fontWeight={700} fill={colors.ink}>
            合格 17 / 20
          </text>
        </g>
        <g opacity={fixed}>
          <text textAnchor="middle" fontSize={64} fontWeight={700} fill={colors.ink}>
            合格 18 / 20
          </text>
        </g>
      </Appear>
      <Card
        x={X}
        y={780}
        w={W - 100}
        h={96}
        lines={["前の 17 件は、そのまま合格"]}
        font={30}
        amount={progress(at(3), 0, 0.45) * (1 - progress(at(4), 0, 0.3))}
      />
      <Check
        x={X + W - 40}
        y={828}
        amount={progress(at(3), 0.3, 0.4) * (1 - progress(at(4), 0, 0.3))}
      />
      <Card
        x={X}
        y={780}
        w={W}
        h={96}
        lines={["別の原因なので、次に直す"]}
        font={30}
        amount={progress(at(4), 0.3, 0.45)}
      />
    </Stage>
  );
}
