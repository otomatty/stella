// 文と動きの対応 (左にコード、右に問い合わせとツールの呼び出し)
// 0 「description は…」3 行目を明るくし、紫の下線。
// 1 「注文の状況を尋ねられたら、ツールが呼ばれました。」上の段: 問い合わせ → ツール、緑の○。
// 2 「ところが、送料を尋ねられた場合にも、呼ばれてしまうことがあります。」下の段: 問い合わせ → ツール、赤の ✕。
// 3 「一言では、いつ使うツールなのかが、伝わりません。」下の段をピンクの枠で囲む。
// 4 「何を返すツールなのかも、伝わりません。」上の段のツールの下に、点線の「返る内容は?」。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, Mark, Stage, colors, progress, useBeats, useTime } from "./lib/kit";

const code = ["{", '  name: "get_order_status",', '  description: "注文を調べる",', "}"];

export default function Wrong({ beats }: MotionProps) {
  const at = useBeats(beats, [2.6, 2.8, 3.6, 3.0, 2.6]);
  const time = useTime();
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={330}
        width={976}
        fontSize={34}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2] },
          { at: beats[3].start, lines: [2] },
        ]}
        underlines={[
          { line: 2, text: "注文を調べる", color: colors.assistant, from: beats[0].start },
        ]}
      />
      <Chip
        x={1230}
        y={380}
        text="A-1042 は今どこですか"
        color={colors.user}
        solid
        font={26}
        amount={progress(at(1), 0, 0.4)}
      />
      <Arrow
        from={{ x: 1420, y: 380 }}
        to={{ x: 1560, y: 380 }}
        color={colors.assistant}
        draw={progress(at(1), 0.3, 0.5)}
      />
      <Chip
        x={1730}
        y={380}
        text="get_order_status"
        color={colors.assistant}
        mono
        font={26}
        amount={progress(at(1), 0.3, 0.4)}
      />
      <Mark x={1730} y={320} kind="ok" amount={progress(at(1), 0.9, 0.3)} />
      <Chip
        x={1730}
        y={500}
        text="返る内容は?"
        color={colors.accent}
        dashed
        font={26}
        amount={progress(at(4), 0, 0.4)}
      />
      <Chip
        x={1230}
        y={700}
        text="送料はいくらですか"
        color={colors.user}
        solid
        font={26}
        amount={progress(at(2), 0, 0.4)}
      />
      <Arrow
        from={{ x: 1400, y: 700 }}
        to={{ x: 1560, y: 700 }}
        color={colors.assistant}
        draw={progress(at(2), 0.3, 0.5)}
      />
      <Chip
        x={1730}
        y={700}
        text="get_order_status"
        color={colors.assistant}
        mono
        font={26}
        amount={progress(at(2), 0.3, 0.4)}
      />
      <Mark x={1730} y={640} kind="ng" amount={progress(at(2), 0.9, 0.3)} />
      <g opacity={progress(at(3), 0, 0.3)}>
        <rect
          x={1020}
          y={630}
          width={860}
          height={140}
          rx={20}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
        />
      </g>
    </Stage>
  );
}
