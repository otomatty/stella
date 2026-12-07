// 文と動きの対応 (左にコード、右にターンの列・費用の棒・ResultMessage)
// (用語「費用」の文は共通処理が重ねて出すので、この部品の beats には入らない。以降の番号は beats の添字)
// 0 「回数の上限は、maxTurns で決めます。」2 行目を明るくし maxTurns に青の下線。ターンの列に赤い線 (10 の右) と「10 で止まる」。
// 1 「費用の上限は、maxBudgetUsd で決めます。」3 行目を明るくし maxBudgetUsd に紫の下線。費用の棒に赤い線 (0.5) と「0.5 で止まる」。
//   (用語「費用」)
// 2 「どちらかの上限に届くと、ResultMessage が返ります。」2〜3 行目を明るくし、2 つの赤い線から ResultMessage の札へ矢印。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { SpendBar, TurnRow } from "./lib/gauges";
import { Arrow, Sheet, colors, PANE } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

const code = ["const options = {", "  maxTurns: 10,", "  maxBudgetUsd: 0.5,", "};"];

export default function SetLimits({ beats }: MotionProps) {
  const at = useBeats(beats, [2.6, 3.0, 3.6]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={code}
        {...PANE}
        y={360}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [1, 2] },
        ]}
        underlines={[
          { line: 1, text: "maxTurns", color: colors.turns, from: beats[0].start },
          { line: 2, text: "maxBudgetUsd", color: colors.budget, from: beats[1].start },
        ]}
      />
      <TurnRow
        x={1100}
        y={370}
        total={10}
        limit={10}
        limitAmount={progress(at(0), 0.3, 0.5)}
        note="10 で止まる"
        noteAmount={progress(at(0), 0.5, 0.4)}
        count={10 * progress(at(0), 0, 0.8)}
      />
      <g opacity={progress(at(1), 0, 0.4)}>
        <SpendBar
          x={1100}
          y={570}
          segs={[]}
          limit={0.5}
          limitAmount={progress(at(1), 0.3, 0.5)}
          limitLabel="0.5 で止まる"
        />
      </g>
      <Arrow
        from={{ x: 1446, y: 715 }}
        to={{ x: 1446, y: 790 }}
        color={colors.accent}
        draw={progress(at(2), 0.2, 0.5)}
      />
      <Arrow
        from={{ x: 1830, y: 490 }}
        to={{ x: 1830, y: 790 }}
        color={colors.accent}
        draw={progress(at(2), 0.2, 0.7)}
      />
      <Sheet
        x={1330}
        y={800}
        width={530}
        rows={[{ text: "ResultMessage" }]}
        font={30}
        amount={progress(at(2), 0.4, 0.4)}
      />
    </Stage>
  );
}
