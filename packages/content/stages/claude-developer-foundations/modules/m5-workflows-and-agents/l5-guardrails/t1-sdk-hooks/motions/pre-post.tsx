// 文と動きの対応 (左にコード、右に実行の順)
// 0 「PostToolUse は、ツールが結果を返したあとに動きます。」コード 3 行目を明るく。右に縦の 4 段 (呼び出し・PreToolUse・実行・PostToolUse) を出し、4 段目をピンクの枠で囲む。
// 1 「ここで、実行された操作を監査の記録に残せます。」4 段目の横に「監査の記録」の札。
// 2 「ただし、実行はもう終わっています。」3 段目を塗りつぶす (済み)。
// 3 「書き換えを防ぐ条件は、実行前の PreToolUse に置きます。」コード 2 行目を明るく。2 段目をピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bothHooks, PANE } from "./lib/code-lines";
import { Appear, Stage, progress, useBeats } from "./lib/shared";
import { Arrow, Chip, colors, MONO } from "./lib/parts";

const steps = [
  { y: 260, text: "ツールの呼び出し", mono: false, color: colors.call },
  { y: 470, text: "PreToolUse", mono: true, color: colors.hook },
  { y: 680, text: "ツールの実行", mono: false, color: colors.call },
  { y: 890, text: "PostToolUse", mono: true, color: colors.hook },
];

export default function PrePost({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 3.4, 2.6, 4.0]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const ring = (i: number) =>
    i === 3
      ? progress(at(0), 0.6, 0.3) * (1 - progress(at(1), 0, 0.3))
      : i === 1
        ? progress(at(3), 0.4, 0.3)
        : 0;
  return (
    <Stage>
      <CodePane
        lines={bothHooks}
        {...PANE}
        y={400}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [1, 2] },
          { at: beats[3].start, lines: [1] },
        ]}
      />
      {steps.map((step, i) => (
        <g key={step.text}>
          <Appear x={1480} y={step.y} amount={progress(at(0), i * 0.15, 0.4)}>
            <rect
              x={-190}
              y={-50}
              width={380}
              height={100}
              rx={18}
              fill={i === 2 ? colors.gray : "white"}
              stroke={step.color}
              strokeWidth={5}
            />
            <text
              y={12}
              textAnchor="middle"
              fontFamily={step.mono ? MONO : undefined}
              fontSize={32}
              fontWeight={600}
              fill={colors.ink}
            >
              {step.text}
            </text>
            <rect
              x={-202}
              y={-62}
              width={404}
              height={124}
              rx={26}
              fill="none"
              stroke={colors.accent}
              strokeWidth={4}
              opacity={ring(i)}
            />
          </Appear>
          {i < 3 ? (
            <Arrow
              from={{ x: 1480, y: step.y + 52 }}
              to={{ x: 1480, y: steps[i + 1].y - 52 }}
              color={colors.ink}
              width={5}
              draw={progress(at(0), 0.3 + i * 0.15, 0.4)}
            />
          ) : null}
        </g>
      ))}
      <Chip
        x={1790}
        y={890}
        text="監査の記録"
        color={colors.hook}
        amount={progress(at(1), 0.2, 0.4)}
        font={26}
      />
      <Chip
        x={1790}
        y={680}
        text="済み"
        color={colors.deny}
        solid
        amount={progress(at(2), 0.2, 0.4)}
        font={26}
      />
    </Stage>
  );
}
