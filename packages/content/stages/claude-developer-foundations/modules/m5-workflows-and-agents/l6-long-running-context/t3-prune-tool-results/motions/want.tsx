// 文と動きの対応 (場面 A と場面 B の 2 つの枠を並べる)
// 0 「注文サポートの枠が、2 つの場面で埋まっています。」2 つの空の枠が出る。
// 1 「場面 A は、会話は短いのに、検索の結果が積まれています。」A に青の依頼と灰色の結果 6 つ。
// 2 「場面 B は、会話の前から、ツールの定義が枠を占めています。」B に紫の定義の大きな札、青の依頼、灰色の結果 1 つ。
// 3 「どちらも、枠を使っているものに合わせて減らしたいと思います。」A の灰色の札、B の紫の札を囲む。
// 4 「どの手段を選べばよいでしょうか。」2 つの枠の間に疑問の印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Blk, colors, progress, QMark, Stage, useBeats, Win } from "./lib/kit";

const AX = 220;
const BX = 1100;
const W = 560;

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats);
  const frame = progress(at(0), 0, 0.5);
  const a = (i: number) => progress(at(1), i * 0.1, 0.35);
  const b = (i: number) => progress(at(2), i * 0.15, 0.4);
  const pick = progress(at(3), 0, 0.4);
  const q = progress(at(4), 0, 0.4);
  return (
    <Stage>
      <Win x={AX} y={150} w={W + 40} h={740} title="場面 A" amount={frame}>
        <Blk
          x={AX + 20}
          y={175}
          w={W}
          h={70}
          lines={["依頼"]}
          fill={colors.blue}
          ink="white"
          amount={a(0)}
        />
        {[1, 2, 3, 4, 5, 6].map((k) => (
          <Blk
            key={k}
            x={AX + 20}
            y={255 + (k - 1) * 100}
            w={W}
            h={90}
            lines={["検索の結果 50 件"]}
            amount={a(k)}
            focus={pick}
          />
        ))}
      </Win>
      <Win x={BX} y={150} w={W + 40} h={740} title="場面 B" amount={frame}>
        <Blk
          x={BX + 20}
          y={175}
          w={W}
          h={470}
          lines={["ツールの定義 50 個"]}
          fill={colors.violet}
          ink="white"
          amount={b(0)}
          focus={pick}
        />
        <Blk
          x={BX + 20}
          y={660}
          w={W}
          h={70}
          lines={["依頼"]}
          fill={colors.blue}
          ink="white"
          amount={b(1)}
        />
        <Blk x={BX + 20} y={745} w={W} h={90} lines={["検索の結果 50 件"]} amount={b(2)} />
      </Win>
      <QMark x={960} y={520} amount={q} />
    </Stage>
  );
}
