// 文と動きの対応 (左にコード、右に 1 回目から 2 回目への矢印。コードは書き換えない)
// 0 「コードでは、前の応答の id を診断に渡します。」5 行目を明るくし、previous_message_id に青の下線。1 回目から 2 回目へ矢印。
// (term) 「この仕組みを、キャッシュの診断と呼びます。」部品の beats には入らない。
// 1 「API は、前回と今回の違いを比べます。」1 回目と 2 回目の札をピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, Fade, Focus, Stage, progress, useBeats, useSeconds } from "./lib/kit";
import { LINES } from "./lib/code";

export default function Diag({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const pair = progress(at(0), 0.1, 0.5);
  const ring = progress(at(1), 0, 0.4);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={380}
        width={920}
        time={time}
        lit={[{ at: beats[0].start, lines: [4] }]}
        underlines={[
          { line: 4, text: "previous_message_id", color: colors.blue, from: beats[0].start },
        ]}
      />
      <Chip x={1100} y={540} text="1 回目" font={34} h={64} amount={pair} />
      <Chip x={1620} y={540} text="2 回目" font={34} h={64} amount={pair} />
      <Fade amount={pair}>
        <path
          d="M 1190 540 H 1520 M 1500 522 L 1524 540 L 1500 558"
          fill="none"
          stroke={colors.ink}
          strokeWidth={5}
        />
      </Fade>
      <Chip
        x={1360}
        y={480}
        text="前の応答の id"
        font={26}
        pad={20}
        h={46}
        stroke={colors.blue}
        color={colors.blue}
        amount={pair}
      />
      <Focus x={1010} y={506} width={180} height={68} amount={ring} radius={34} />
      <Focus x={1530} y={506} width={180} height={68} amount={ring} radius={34} />
    </Stage>
  );
}
