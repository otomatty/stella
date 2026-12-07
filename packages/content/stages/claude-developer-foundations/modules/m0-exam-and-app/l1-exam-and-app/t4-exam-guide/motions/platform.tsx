// 文と動きの対応 (Claude Developer Platform のドキュメント)
// 0 「API の仕様は、Claude Developer Platform で確かめます。」窓が出て、上に札。
// 1 「機能を探すときは、Features overview を開きます。」左の「Features overview」を囲み、右に機能の一覧の枠。
// 2 「該当のページを開いたら、条件と制限を読みます。」右の枠に「条件」「制限」の札。
// 3 「リクエストの形なら、Using the Messages API です。」左の 2 つ目を囲み、右が「リクエストの形」に変わる。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { DocWindow } from "./lib/docs";
import { Chip, colors, Txt } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

const SIDE = [
  "Features overview",
  "Using the Messages API",
  "Stop reasons and fallback",
  "Model capabilities",
];

export default function Platform({ beats }: MotionProps) {
  const at = useBeats(beats, [4.6, 3.6, 3.8, 4.2]);
  const second = progress(at(3), 0, 0.4);
  const hi = second > 0.5 ? 1 : progress(at(1), 0, 0.4) > 0 ? 0 : -1;
  return (
    <Stage>
      <Chip
        x={960}
        y={130}
        text="Claude Developer Platform のドキュメント"
        font={40}
        color={colors.blue}
        solid
        amount={progress(at(0), 0, 0.4)}
      />
      <DocWindow
        x={960}
        y={560}
        w={1620}
        h={720}
        address="platform.claude.com/docs"
        side={SIDE}
        hi={hi}
        amount={progress(at(0), 0.3, 0.5)}
      >
        <g opacity={1 - second}>
          <g opacity={progress(at(1), 0.3, 0.4)}>
            <Txt x={50} y={90} size={50} anchor="start">
              Features overview
            </Txt>
            {[0, 1, 2].map((i) => (
              <rect
                key={i}
                x={50 + i * 330}
                y={150}
                width={300}
                height={170}
                rx={16}
                fill={colors.soft}
              />
            ))}
          </g>
          <Chip
            x={200}
            y={420}
            text="条件"
            font={40}
            color={colors.accent}
            solid
            amount={progress(at(2), 0, 0.4)}
          />
          <Chip
            x={420}
            y={420}
            text="制限"
            font={40}
            color={colors.accent}
            solid
            amount={progress(at(2), 0.6, 0.4)}
          />
        </g>
        <g opacity={second}>
          <Txt x={50} y={90} size={50} anchor="start">
            Using the Messages API
          </Txt>
          <rect x={50} y={150} width={900} height={170} rx={16} fill={colors.soft} />
          <Txt x={90} y={250} size={42} anchor="start" color={colors.violet}>
            リクエストの形
          </Txt>
        </g>
      </DocWindow>
    </Stage>
  );
}
