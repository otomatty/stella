// 文と動きの対応 (左にコード、右に U17 の履歴の枠)
// 0 「利用者の ID だけで履歴を選ぶと、どうなるでしょうか。」1 行目を明るくし userId に下線。枠に 4 件の札。
// 1 「返品のタブで送った発言も、同じ履歴の末尾に足されます。」2 行目を明るくし、返品の青い札が末尾に付く。
// 2 「messages には、返品と配送先の発言が混ざって入ります。」4 行目を明るくし、枠にピンクの枠と ✕。
// 3 「そのため、返品のタブに、配送先の話が返ってきます。」配送先の札 (紫) にピンクの枠。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { byUser, PANE } from "./lib/code-lines";
import { D1, DA1, MsgCard, R1, R2, RA1, Shelf } from "./lib/history";
import { colors, Mark } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

const X = 1470;
const Y = [380, 490, 600, 710, 820];
export default function ByUser({ beats }: MotionProps) {
  const at = useBeats(beats);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={byUser}
        {...PANE}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [3] },
        ]}
        underlines={[{ line: 0, text: "userId", color: colors.accent, from: beats[0].start }]}
      />
      <Shelf x={X} y={580} w={760} h={720} label="U17 の履歴" frame={progress(at(2), 0.2, 0.3)} />
      <MsgCard msg={R1} x={X} y={Y[0]} w={680} amount={progress(at(0), 0, 0.4)} />
      <MsgCard msg={RA1} x={X} y={Y[1]} w={680} amount={progress(at(0), 0.2, 0.4)} />
      <MsgCard msg={D1} x={X} y={Y[2]} w={680} amount={progress(at(0), 0.4, 0.4)} />
      <MsgCard msg={DA1} x={X} y={Y[3]} w={680} amount={progress(at(0), 0.6, 0.4)} />
      <MsgCard msg={R2} x={X} y={Y[4]} w={680} amount={progress(at(1), 0, 0.4)} />
      <MsgCard msg={D1} x={X} y={Y[2]} w={680} frame={progress(at(3), 0.2, 0.3)} />
      <Mark x={X + 410} y={Y[2]} ok={false} amount={progress(at(2), 0.4, 0.3)} size={24} />
    </Stage>
  );
}
