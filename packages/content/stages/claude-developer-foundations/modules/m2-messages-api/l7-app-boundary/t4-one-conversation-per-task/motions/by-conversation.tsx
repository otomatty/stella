// 文と動きの対応 (左にコード、右に会話ごとの 2 つの枠)
// 0 「返品と配送先で、会話を分けて保存します。」1 行目が convId を足した形に書き換わり、枠が 2 つ出る (U17・return / U17・address)。
// (用語「会話 ID」の文は共通処理が重ねて出す)
// 1 「返品のタブでは、U17 の return の履歴を選びます。」1 行目を明るくし convId に下線。return の枠にピンクの枠。address を薄くする。
// 2 「選んだ履歴の末尾に、新しい発言を足します。」2 行目を明るくし、return の枠の末尾に青い札。
// 3 「messages には、返品の発言だけが入ります。」4 行目を明るくし、return の枠に ○。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { BY_CONV, byUser, PANE } from "./lib/code-lines";
import { D1, DA1, MsgCard, R1, R2, RA1, Shelf } from "./lib/history";
import { colors, Mark } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function ByConversation({ beats }: MotionProps) {
  const at = useBeats(beats);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const dim = 1 - 0.65 * progress(at(1), 0, 0.4);
  return (
    <Stage>
      <CodePane
        lines={byUser}
        {...PANE}
        time={time}
        swaps={[{ line: 0, to: BY_CONV, at: beats[0].start }]}
        lit={[
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [1] },
          { at: beats[3].start, lines: [3] },
        ]}
        underlines={[{ line: 0, text: "convId", color: colors.accent, from: beats[1].start }]}
      />
      <Shelf
        x={1250}
        y={560}
        w={400}
        h={640}
        label="U17・return"
        amount={progress(at(0), 0, 0.5)}
        frame={progress(at(1), 0.2, 0.3)}
      />
      <Shelf
        x={1700}
        y={560}
        w={400}
        h={640}
        label="U17・address"
        amount={progress(at(0), 0.2, 0.5)}
        opacity={dim}
      />
      <MsgCard msg={R1} x={1250} y={440} w={340} font={24} amount={progress(at(0), 0.5, 0.4)} />
      <MsgCard msg={RA1} x={1250} y={550} w={340} font={24} amount={progress(at(0), 0.6, 0.4)} />
      <MsgCard msg={R2} x={1250} y={660} w={340} font={24} amount={progress(at(2), 0, 0.4)} />
      <MsgCard
        msg={D1}
        x={1700}
        y={440}
        w={340}
        font={24}
        amount={progress(at(0), 0.7, 0.4)}
        opacity={dim}
      />
      <MsgCard
        msg={DA1}
        x={1700}
        y={550}
        w={340}
        font={24}
        amount={progress(at(0), 0.8, 0.4)}
        opacity={dim}
      />
      <Mark x={1250} y={830} ok amount={progress(at(3), 0.2, 0.3)} size={26} />
    </Stage>
  );
}
