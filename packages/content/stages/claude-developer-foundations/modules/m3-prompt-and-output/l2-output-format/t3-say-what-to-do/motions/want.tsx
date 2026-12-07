// 文と動きの対応 (左に利用者、右にいまのお知らせと、したい形)
// 0 「配送が遅れたとき、注文サポートはお知らせの文を作ります。」青い問い合わせが出て、いまのお知らせの札 (箇条書きの語句) が出る。
// 1 「いまのお知らせは、短い語句が並んでいるだけです。」いまのお知らせの札をピンクで囲む。
// 2 「これを、理由から連絡の予定までつながる文章にしたいと思います。」したい形の点線の札 (文章) が出て、矢印が伸びる。
// 3 「どう頼めばよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Customer } from "./lib/customer";
import { Appear, Arrow, Card, QuestionMark, Stage, colors, progress, useBeats } from "./lib/kit";

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3, 3.8, 1.6]);
  return (
    <Stage>
      <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-480 -480)">
          <Customer ask={progress(at(0), 0.3, 0.4)} />
        </g>
      </Appear>
      <Card
        x={1290}
        y={280}
        w={720}
        h={190}
        title="いまのお知らせ"
        amount={progress(at(0), 1.2, 0.4)}
        rows={[
          { text: "・配送車の点検", size: 32 },
          { text: "・次の連絡は 17 時", size: 32 },
        ]}
        frame={progress(at(1), 0.2, 0.4)}
      />
      <Arrow
        from={{ x: 1290, y: 410 }}
        to={{ x: 1290, y: 560 }}
        color={colors.accent}
        draw={progress(at(2), 0.6, 0.6)}
      />
      <Card
        x={1290}
        y={700}
        w={720}
        h={190}
        title="したい形"
        border={colors.accent}
        dashed
        amount={progress(at(2), 0, 0.5)}
        rows={[
          { text: "配送車の点検のため、お届けが遅れています。", size: 28 },
          { text: "次の連絡は 17 時の予定です。", size: 28 },
        ]}
      />
      <QuestionMark x={1760} y={720} amount={progress(at(3), 0, 0.4)} />
    </Stage>
  );
}
