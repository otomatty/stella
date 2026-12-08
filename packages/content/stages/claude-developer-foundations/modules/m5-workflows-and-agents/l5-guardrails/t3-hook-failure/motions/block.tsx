// 文と動きの対応 (左にコード、右にツールの結果)
// 0 「matcher の中に、onFailure を足して block を指定します。」コード 5 行目を明るくし onFailure に紫の下線。
// 1 「こうすると、フックが失敗したときも、編集は遮断されます。」コード 4〜5 行目を明るく。右に「Edit」の札と ✕。
// 2 「ツールの結果には、遮断した理由が入ります。」右にツールの結果の札 (failed; blocking because / onFailure is "block")。
// 3 「Edit は実行されず、注文の記録は変わりません。」右下の記録に「変わらない」。
// 4 「Claude には、フックの例外の文面は見えません。」結果の札をピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { blocked, PANE, violet } from "./lib/code-lines";
import { Arrow, Chip, colors, Cross, RecordCard, ResultCard, ToolBox } from "./lib/parts";
import { Stage, progress, useBeats } from "./lib/shared";

export default function Block({ beats }: MotionProps) {
  const at = useBeats(beats, [3.8, 4.0, 3.2, 3.2, 3.4]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={blocked}
        {...PANE}
        time={time}
        lit={[
          { at: beats[0].start, lines: [4] },
          { at: beats[1].start, lines: [3, 4] },
          { at: beats[2].start, lines: [3, 4] },
          { at: beats[4].start, lines: [4] },
        ]}
        underlines={[{ line: 4, text: "onFailure", color: violet, from: beats[0].start }]}
      />
      <Chip
        x={1200}
        y={250}
        text="Edit"
        color={colors.call}
        solid
        mono
        amount={progress(at(1), 0.2, 0.4)}
      />
      <Arrow
        from={{ x: 1280, y: 250 }}
        to={{ x: 1580, y: 250 }}
        color={colors.deny}
        draw={progress(at(1), 0.8, 0.5)}
      />
      <ToolBox
        x={1730}
        y={250}
        text="実行"
        width={240}
        amount={progress(at(1), 0.2, 0.4)}
        dim={progress(at(1), 1.6, 0.4)}
      />
      <Cross x={1420} y={250} amount={progress(at(1), 1.6, 0.4)} size={16} />
      <ResultCard
        y={470}
        lines={["failed; blocking because", 'onFailure is "block"']}
        color={colors.deny}
        amount={progress(at(2), 0.2, 0.4)}
      />
      <rect
        x={1048}
        y={392}
        width={824}
        height={156}
        rx={26}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={progress(at(4), 0.2, 0.3)}
      />
      <RecordCard
        x={1480}
        y={790}
        amount={progress(at(3), 0, 0.4)}
        safe={progress(at(3), 0.3, 0.4)}
      />
    </Stage>
  );
}
