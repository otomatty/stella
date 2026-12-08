// 文と動きの対応 (左に Claude Code の出力、右に集計スクリプト)
// 0 「CI で、在庫レポートの要約を作っています。」左に、文章の行が並ぶ出力の枠。
// 1 「Claude Code の出力は、集計用のスクリプトが受け取ります。」右にスクリプトの枠と矢印。
// 2 「要約と費用を、出力から取り出したいと思います。」スクリプトの中に点線の「要約」「費用」の札。
// 3 「ところが、出力は人が読む文章で、どこに何があるか決まっていません。」矢印に ✕。
// 4 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, Cross, Panel, QuestionMark, colors } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

const bars = [520, 440, 500, 380, 470];

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Panel
        x={110}
        y={300}
        width={700}
        height={420}
        title="Claude Code の出力"
        amount={progress(at(0), 0, 0.5)}
      >
        {bars.map((w, i) => (
          <rect
            // biome-ignore lint/suspicious/noArrayIndexKey: 位置が識別子
            key={i}
            x={60}
            y={70 + i * 62}
            width={w}
            height={30}
            rx={15}
            fill={colors.gray}
          />
        ))}
      </Panel>
      <Arrow
        from={{ x: 830, y: 510 }}
        to={{ x: 1010, y: 510 }}
        color={colors.ink}
        draw={progress(at(1), 0.3, 0.5)}
      />
      <Panel
        x={1030}
        y={300}
        width={780}
        height={420}
        title="集計スクリプト"
        amount={progress(at(1), 0, 0.5)}
      />
      <Chip
        x={1420}
        y={450}
        text="要約"
        color={colors.accent}
        dashed
        font={44}
        amount={progress(at(2), 0, 0.4)}
      />
      <Chip
        x={1420}
        y={600}
        text="費用"
        color={colors.accent}
        dashed
        font={44}
        amount={progress(at(2), 0.4, 0.4)}
      />
      <Cross x={920} y={510} amount={progress(at(3), 0, 0.3)} size={28} />
      <QuestionMark x={920} y={400} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
