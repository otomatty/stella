// 文と動きの対応 (左にコード、右にツールの札)
// 0 「フックは、options の hooks に登録します。」コード 3〜6 行目を明るく。右に紫のフックの箱。
// 1 「matcher には、対象のツール名を書きます。」4 行目を明るくし Write|Edit に紫の下線。右に Read・Write・Edit の札。
// 2 「Write と Edit の呼び出しだけが、フックに届きます。」Write・Edit の札から箱へ矢印。
// 3 「Read は対象外なので、そのまま実行されます。」Read の札から「実行」へ青い矢印。
// 4 「matcher が見るのは、ツールの名前だけです。」4 行目を明るくする。3 つの札をピンクの枠で囲む。
// 5 「これで、調べる間の書き換えは、実行前に止まります。」コード全体を明るく。Write・Edit の矢印に ✕。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { PANE, registered, violet } from "./lib/code-lines";
import { Arrow, Chip, colors, Cross, HookBox } from "./lib/parts";
import { Stage, progress, useBeats } from "./lib/shared";

export default function Matcher({ beats }: MotionProps) {
  const at = useBeats(beats, [2.6, 3.0, 3.4, 3.0, 3.0, 3.4]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const names = progress(at(4), 0.2, 0.3) * (1 - progress(at(5), 0, 0.3));
  return (
    <Stage>
      <CodePane
        lines={registered}
        {...PANE}
        y={330}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2, 3, 4, 5] },
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [3] },
          { at: beats[4].start, lines: [3] },
          { at: beats[5].start, lines: [0, 1, 2, 3, 4, 5, 6] },
        ]}
        underlines={[{ line: 3, text: "Write|Edit", color: violet, from: beats[1].start }]}
      />
      <HookBox x={1650} y={360} amount={progress(at(0), 0.3, 0.4)} name="denyEdit" />
      <Chip
        x={1180}
        y={280}
        text="Write"
        color={colors.hook}
        solid
        mono
        amount={progress(at(1), 0.8, 0.4)}
      />
      <Chip
        x={1180}
        y={440}
        text="Edit"
        color={colors.hook}
        solid
        mono
        amount={progress(at(1), 1.2, 0.4)}
      />
      <Chip
        x={1180}
        y={640}
        text="Read"
        color={colors.call}
        solid
        mono
        amount={progress(at(1), 1.6, 0.4)}
      />
      <Arrow
        from={{ x: 1270, y: 290 }}
        to={{ x: 1390, y: 330 }}
        color={colors.hook}
        draw={progress(at(2), 0.2, 0.5)}
      />
      <Arrow
        from={{ x: 1260, y: 430 }}
        to={{ x: 1390, y: 390 }}
        color={colors.hook}
        draw={progress(at(2), 0.7, 0.5)}
      />
      <Cross x={1330} y={310} amount={progress(at(5), 0.8, 0.4)} size={14} />
      <Cross x={1325} y={410} amount={progress(at(5), 1.1, 0.4)} size={14} />
      <Arrow
        from={{ x: 1270, y: 640 }}
        to={{ x: 1440, y: 640 }}
        color={colors.call}
        draw={progress(at(3), 0.2, 0.5)}
      />
      <Chip
        x={1700}
        y={640}
        text="そのまま実行"
        color={colors.ok}
        solid
        amount={progress(at(3), 0.6, 0.4)}
      />
      <rect
        x={1040}
        y={200}
        width={280}
        height={520}
        rx={26}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={names}
      />
    </Stage>
  );
}
