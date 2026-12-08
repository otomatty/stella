// 文と動きの対応 (左にコード、右に実行の記録)
// 0 「まず、指示だけで止められるか試します。」コード全体を明るく。
// 1 「prompt に、書き換えないでください、と書きます。」2 行目を明るくし、指示の文に青の下線。
// 2 「実行の記録では、Read のあとに Edit が呼ばれています。」右に記録の行 2 つ。Edit の行をピンクの枠で囲む。
// 3 「この記録では、指示があっても Edit が実行されました。」Edit の行に赤の「実行」札。
// 4 「注文の記録は、書き換えられてしまいました。」右下に orders.json が「書き換わった」。
// 5 「呼び出しの前に止める場所が、別に要ります。」コードを薄くし、ピンクの「?」。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { blue, PANE, prompted } from "./lib/code-lines";
import { colors, LogRow, QuestionMark, RecordCard } from "./lib/parts";
import { Stage, progress, useBeats } from "./lib/shared";

export default function PromptOnly({ beats }: MotionProps) {
  const at = useBeats(beats, [2.2, 3.2, 3.6, 3.4, 2.8, 3.0]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={prompted}
        {...PANE}
        fontSize={34}
        y={380}
        time={time}
        lit={[
          { at: beats[1].start, lines: [1] },
          { at: beats[5].start, lines: [] },
        ]}
        underlines={[{ line: 1, text: "書き換えないで", color: blue, from: beats[1].start }]}
      />
      <text x={1060} y={230} fontSize={32} fill={colors.ink} opacity={progress(at(2), 0, 0.4)}>
        実行の記録
      </text>
      <LogRow
        y={300}
        text="Read  orders.json"
        tag="実行"
        tagColor={colors.call}
        amount={progress(at(2), 0, 0.4)}
      />
      <LogRow
        y={410}
        text="Edit  orders.json"
        tag="実行"
        tagColor={colors.deny}
        amount={progress(at(2), 0.8, 0.4)}
        tagAmount={progress(at(3), 0, 0.4)}
        frame={progress(at(2), 1.6, 0.3) * (1 - progress(at(4), 0, 0.3))}
      />
      <RecordCard
        x={1470}
        y={700}
        amount={progress(at(4), 0, 0.4)}
        changed={progress(at(4), 0.3, 0.4)}
      />
      <QuestionMark x={1000} y={760} amount={progress(at(5), 0, 0.4)} />
    </Stage>
  );
}
