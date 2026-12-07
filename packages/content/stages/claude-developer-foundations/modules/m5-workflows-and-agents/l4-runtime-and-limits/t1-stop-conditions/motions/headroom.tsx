// 文と動きの対応 (左にコード、右に費用の棒)
// 0 「費用は、応答が届いたあとで、上限と照らし合わせます。」棒に「応答」の札と区間が加わり、上限の赤い線をピンクの枠で囲む。
// 1 「上限に届いた応答も、最後まで受け取ります。」次の区間が加わり、赤い線をまたぐ。
// 2 「そのため、費用が上限を、その応答の分だけ超えることがあります。」線より右の部分に「超えた分」の札。
// 3 「動いているサブエージェントの費用も、止まるまで加わります。」黄色の区間が右に加わる。
// 4 「上限には、余裕を持たせて設定します。」2 行目が 0.5 から 0.4 に書き換わり、赤い線が左へ動く。棒は線の手前で止まる形に描き直す。
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { SpendBar } from "./lib/gauges";
import { Appear } from "./lib/shared";
import { Pill, colors, PANE } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

const code = ["const options = {", "  maxBudgetUsd: 0.5,", "};"];
const X = 1080;
const W = 760;

export default function Headroom({ beats }: MotionProps) {
  const at = useBeats(beats, [4.0, 3.2, 4.4, 4.2, 3.2]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const fix = progress(at(4), 0.4, 0.8);
  const limit = interpolate(fix, [0, 1], [0.5, 0.4]);
  const oldOpacity = 1 - progress(at(4), 0.1, 0.4);
  const newIn = progress(at(4), 0.9, 0.6);
  const px = (v: number) => X + v * W;
  return (
    <Stage>
      <CodePane
        lines={code}
        {...PANE}
        x={24}
        y={420}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[4].start, lines: [1] },
        ]}
        underlines={[{ line: 1, text: "maxBudgetUsd", color: colors.budget, from: beats[0].start }]}
        swaps={[{ line: 1, to: "  maxBudgetUsd: 0.4,", at: beats[4].start + 0.5 }]}
      />
      <SpendBar
        x={X}
        y={520}
        width={W}
        height={64}
        label="費用 (USD)"
        limit={limit}
        limitAmount={1}
        segs={[
          { from: 0, to: 0.38, color: colors.budget, opacity: oldOpacity },
          {
            from: 0.38,
            to: 0.38 + 0.08 * progress(at(0), 0.4, 0.5),
            color: colors.budget,
            opacity: oldOpacity,
          },
          {
            from: 0.46,
            to: 0.46 + 0.1 * progress(at(1), 0.2, 0.6),
            color: colors.budget,
            opacity: oldOpacity,
          },
          {
            from: 0.56,
            to: 0.56 + 0.08 * progress(at(3), 0.3, 0.6),
            color: colors.amber,
            opacity: oldOpacity,
          },
          { from: 0, to: 0.3 * newIn, color: colors.budget, opacity: 1 - oldOpacity },
          { from: 0.3, to: 0.3 + 0.08 * newIn, color: colors.budget, opacity: 1 - oldOpacity },
          { from: 0.38, to: 0.38 + 0.06 * newIn, color: colors.budget, opacity: 1 - oldOpacity },
          { from: 0.44, to: 0.44 + 0.04 * newIn, color: colors.amber, opacity: 1 - oldOpacity },
        ]}
      />
      <Pill
        x={px(0.42)}
        y={470}
        text="応答"
        color={colors.budget}
        font={26}
        amount={progress(at(0), 0.2, 0.4) * (1 - progress(at(1), 0, 0.3)) * oldOpacity}
      />
      <Pill
        x={px(0.51)}
        y={470}
        text="応答"
        color={colors.budget}
        font={26}
        amount={progress(at(1), 0.2, 0.4) * oldOpacity}
      />
      <Appear
        x={px(0.5) + (px(0.56) - px(0.5)) / 2}
        y={680}
        amount={progress(at(2), 0.2, 0.4) * oldOpacity}
      >
        <rect
          x={-(px(0.56) - px(0.5)) / 2}
          y={-14}
          width={px(0.56) - px(0.5)}
          height={8}
          rx={4}
          fill={colors.accent}
        />
        <text y={46} textAnchor="middle" fontSize={28} fontWeight={600} fill={colors.ink}>
          超えた分
        </text>
      </Appear>
      <Pill
        x={px(0.6)}
        y={470}
        text="サブエージェント"
        color={colors.amber}
        font={26}
        amount={progress(at(3), 0.2, 0.4) * oldOpacity}
      />
      <Appear x={0} y={0} amount={newIn} opacity={1 - oldOpacity}>
        <rect
          x={px(0.4)}
          y={664}
          width={px(0.5) - px(0.4)}
          height={8}
          rx={4}
          fill={colors.accent}
        />
        <text
          x={(px(0.4) + px(0.5)) / 2}
          y={716}
          textAnchor="middle"
          fontSize={28}
          fontWeight={600}
          fill={colors.ink}
        >
          余裕
        </text>
      </Appear>
    </Stage>
  );
}
