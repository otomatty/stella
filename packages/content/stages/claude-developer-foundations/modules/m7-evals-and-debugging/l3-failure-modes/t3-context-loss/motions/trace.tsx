// 文と動きの対応 (たどる。左にコード、右に図。最後の文の term は部品の beats に入らない)
// 0 「アプリは、圧縮を頼む呼び出しを送ります。」1 行目を明るくする。右上に灰色の「圧縮を頼む呼び出し」。
// 1 「応答には、圧縮結果のブロックが入っています。」紫の「圧縮結果のブロック」の札。
// 2 「次に、履歴を作り直す行を見ます。」2〜5 行目を明るくし、「次のリクエスト」の枠が出る。
// 3 「この行には、利用者の質問しか入っていません。」4 行目を明るくし question に青い下線。枠に青い「user: 質問」。
// 4 「圧縮結果のブロックが、履歴に入っていません。」ブロックから枠への矢印に ✕。
// 5 「そのため Claude には、要約が届きません。」下の Claude の札を囲む。
// 6 (term) 「この教材では、…をコンテキストの喪失と呼びます。」
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Arrow,
  Box,
  CodePane,
  Cross,
  colors,
  progress,
  Record,
  Stage,
  useBeats,
  useSeconds,
} from "./lib/kit";
import { LINES, PANE } from "./lib/code";

export default function Trace({ beats }: MotionProps) {
  const at = useBeats(beats);
  const time = useSeconds();
  return (
    <Stage>
      <CodePane
        lines={LINES}
        {...PANE}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [1, 2, 3, 4] },
          { at: beats[3].start, lines: [3] },
          { at: beats[4].start, lines: [1, 2, 3, 4] },
          { at: beats[5].start, lines: [] },
        ]}
        underlines={[
          {
            line: 3,
            text: "question",
            color: colors.blue,
            from: beats[3].start,
            to: beats[4].start,
          },
        ]}
      />
      <Box
        x={1190}
        y={170}
        w={660}
        h={100}
        lines={["圧縮を頼む呼び出し"]}
        font={34}
        amount={progress(at(0), 0.2, 0.4)}
      />
      <Box
        x={1190}
        y={310}
        w={660}
        h={110}
        lines={["圧縮結果のブロック"]}
        font={36}
        stroke={colors.violet}
        color={colors.violet}
        amount={progress(at(1), 0, 0.4)}
      />
      <Arrow x1={1520} y1={430} x2={1520} y2={520} amount={progress(at(4), 0, 0.4)} />
      <Cross x={1520} y={475} amount={progress(at(4), 0.4, 0.3)} size={30} />
      <Record
        x={1190}
        y={540}
        w={660}
        title="次のリクエスト"
        font={34}
        amount={progress(at(2), 0.2, 0.4)}
        rows={[{ text: "user: 質問", color: colors.blue, amount: progress(at(3), 0.2, 0.4) }]}
      />
      <Box
        x={1190}
        y={780}
        w={660}
        h={110}
        lines={["Claude: 質問だけ届く"]}
        font={36}
        amount={progress(at(5), 0, 0.4)}
        focus={progress(at(5), 0.3, 0.3)}
      />
    </Stage>
  );
}
