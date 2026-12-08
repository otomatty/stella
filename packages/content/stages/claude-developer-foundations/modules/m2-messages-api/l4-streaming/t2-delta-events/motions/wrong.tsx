// 文と動きの対応 (左にコード、右に図)
// 0 「いまのコードは、届いたものを、普通の応答と同じ形で読んでいます。」2 行目を明るくする。右に届いた 1 つ (JSON) が出る。
// 1 「content の先頭から、text を取り出そうとしています。」content[0] に紫の下線。
// 2 「ところが、届いた一つに、content はありません。」JSON の下に「content は無い」の札。
// (用語「イベント」の文は共通処理が重ねて出すので、この部品の beats には入らない。以降の番号は beats の添字)
// 3 「取り出せないので、画面には何も足されません。」画面が出て「何も出ない」の札と ✕。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, Cross, progress, Screen, Stage, useBeats, useTime } from "./lib/kit";
import { EVENT_JSON } from "./lib/data";

const CODE = [
  "for await (const event of stream) {",
  "  appendToScreen(event.content[0].text);",
  "}",
];

export default function Wrong({ beats }: MotionProps) {
  const at = useBeats(beats, [4.4, 3.6, 3.6, 3.6]);
  const time = useTime();
  return (
    <Stage>
      <CodePane
        lines={CODE}
        x={24}
        y={380}
        width={1000}
        fontSize={32}
        time={time}
        lit={[{ at: beats[0].start, lines: [1] }]}
        underlines={[
          { line: 1, text: "content[0]", color: colors.assistant, from: beats[1].start },
        ]}
      />
      <g opacity={progress(at(0), 0.6, 0.4)}>
        <CodePane lines={EVENT_JSON} x={1080} y={120} width={780} fontSize={27} time={time} />
      </g>
      <Chip
        x={1470}
        y={566}
        text="content は無い"
        color={colors.error}
        solid
        amount={progress(at(2), 0.3, 0.4)}
      />
      <Screen
        x={1080}
        y={640}
        w={780}
        h={260}
        amount={progress(at(3), 0, 0.4)}
        note="何も出ない"
        noteColor={colors.accent}
        noteAmount={progress(at(3), 0.6, 0.4)}
      />
      <Cross x={1200} y={760} size={26} amount={progress(at(3), 0.8, 0.3)} />
    </Stage>
  );
}
