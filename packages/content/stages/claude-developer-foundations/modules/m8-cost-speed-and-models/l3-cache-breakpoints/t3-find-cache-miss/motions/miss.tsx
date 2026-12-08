// 文と動きの対応 (左にコード、右にリクエストの札 2 枚。コードは書き換えない)
// 0 「コードでは、指示の前に、今の時刻を入れています。」3 行目を明るくし、now に紫・GUIDE に青の下線。1 回目の札 (時刻 10:01・指示・区切り・質問) が出る。
// 1 「時刻は、リクエストのたびに変わります。」2 回目の札 (時刻 10:02) が出て、2 枚の時刻をピンクの枠で囲む。
// 2 「区切りは、指示の末尾にあります。」4 行目を明るくし、2 枚の札の区切りの線と札が出る。
// 3 「区切りより前が変わるので、前回と一致しません。」2 枚の間に赤い ✕ と「一致しない」。
// 4 「そのため、指示の分も書き込み直しです。」2 回目の下に「書き込み」と赤い「読み込み 0」。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Chip, colors, Stage, progress, useBeats, useSeconds } from "./lib/kit";
import { CARD_H, FlagLabel, RequestCard, flagX } from "./lib/request";
import { LINES } from "./lib/code";

const X = 1010;
const Y1 = 300;
const Y2 = 540;

export default function Miss({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const flag = progress(at(2), 0, 0.4);
  const ring = progress(at(1), 0.3, 0.4) * (1 - progress(at(2), 0, 0.3));
  const ng = progress(at(3), 0, 0.4);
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
          { at: beats[2].start, lines: [3] },
          { at: beats[4].start, lines: [2, 3] },
        ]}
        underlines={[
          { line: 2, text: "${now}", color: colors.violet, from: beats[0].start },
          { line: 2, text: "${GUIDE}", color: colors.blue, from: beats[0].start },
        ]}
      />
      <RequestCard
        x={X}
        y={Y1}
        label="1 回目"
        time={1}
        timeText="時刻 10:01"
        layout={0}
        amount={progress(at(0), 0.1, 0.5)}
        flag={flag}
        focusTime={ring}
      />
      <RequestCard
        x={X}
        y={Y2}
        label="2 回目"
        time={1}
        timeText="時刻 10:02"
        layout={0}
        amount={progress(at(1), 0, 0.5)}
        flag={flag}
        focusTime={ring}
      />
      <FlagLabel x={flagX(X, 0)} y={Y1 - 24} amount={flag} />
      <FlagLabel x={flagX(X, 0)} y={Y2 - 24} amount={flag} />
      <Chip
        x={X + 190}
        y={(Y1 + CARD_H + Y2) / 2}
        text="一致しない"
        stroke={colors.red}
        color={colors.red}
        amount={ng}
      />
      <Appear x={X + 60} y={(Y1 + CARD_H + Y2) / 2} amount={ng}>
        <path
          d="M -18 -18 L 18 18 M 18 -18 L -18 18"
          fill="none"
          stroke={colors.red}
          strokeWidth={6}
          strokeLinecap="round"
        />
      </Appear>
      <Chip x={X + 190} y={Y2 + CARD_H + 44} text="書き込み" amount={progress(at(4), 0, 0.4)} />
      <Chip
        x={X + 480}
        y={Y2 + CARD_H + 44}
        text="読み込み 0"
        stroke={colors.red}
        color={colors.red}
        amount={progress(at(4), 0.2, 0.4)}
      />
    </Stage>
  );
}
