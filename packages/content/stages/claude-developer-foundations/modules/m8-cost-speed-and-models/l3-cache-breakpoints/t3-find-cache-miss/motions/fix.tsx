// 文と動きの対応 (左にコード、右にリクエストの札 2 枚。コードは 2 行を書き換える)
// 0 「まず、指示から時刻を外します。」3 行目を GUIDE だけに書き換える。時刻のブロックが消え、指示が先頭へ寄る。
// 1 「時刻は、毎回変わる質問側に移します。」7 行目を時刻つきの質問に書き換える。区切りの後ろに時刻のブロックが出る。
// 2 「区切りより前は、毎回同じになります。」2 枚の札の指示を、緑の「前半が一致」でつなぐ。
// 3 「2 回目は、指示を読み込めます。」2 回目の指示の下に緑の「読み込み」。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, Stage, progress, useBeats, useSeconds } from "./lib/kit";
import { LINES } from "./lib/code";
import { CARD_H, FlagLabel, RequestCard, flagX } from "./lib/request";

const X = 1010;
const Y1 = 300;
const Y2 = 540;

export default function Fix({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const layout = progress(at(0), 0.1, 0.6);
  const timeShown = 1 - progress(at(0), 0, 0.3) + progress(at(1), 0.2, 0.5);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={380}
        width={920}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2] },
          { at: beats[1].start, lines: [6] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [3] },
        ]}
        swaps={[
          { line: 2, to: "    text: GUIDE,", at: beats[0].start },
          { line: 6, to: "    content: `今は ${now}。${question}` }],", at: beats[1].start },
        ]}
      />
      <RequestCard
        x={X}
        y={Y1}
        label="1 回目"
        time={timeShown}
        timeText="時刻 10:01"
        layout={layout}
      />
      <RequestCard
        x={X}
        y={Y2}
        label="2 回目"
        time={timeShown}
        timeText="時刻 10:02"
        layout={layout}
      />
      <FlagLabel x={flagX(X, layout)} y={Y1 - 24} amount={1} />
      <FlagLabel x={flagX(X, layout)} y={Y2 - 24} amount={1} />
      <Chip
        x={X + 150}
        y={(Y1 + CARD_H + Y2) / 2}
        text="前半が一致"
        fill={colors.green}
        color="white"
        stroke={colors.green}
        amount={progress(at(2), 0, 0.4)}
      />
      <Chip
        x={X + 250}
        y={Y2 + CARD_H + 44}
        text="読み込み"
        fill={colors.green}
        color="white"
        stroke={colors.green}
        amount={progress(at(3), 0, 0.4)}
      />
    </Stage>
  );
}
