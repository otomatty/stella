// 文と動きの対応 (左に 2 つの指示、右にそれぞれの応答の例)
// 0 「A は、してはいけないことだけを伝える指示です。」A の 2 行を明るくし、右上に A の応答の例 (箇条書き)。
// 1 「公式の資料は、A のような書き方を避けるよう勧めています。」A の札の枠を赤にする。
// (用語「出力の書き方」の文は共通処理が重ねて出す。以降の番号は beats の添字)
// 2 「B は、してほしい形をそのまま書いた指示です。」B の 2 行を明るくし、右下に B の応答の例 (文章)。
// 3 「公式の資料は、B のような書き方を勧めています。」B の札の枠を緑にする。
// 4 「注文サポートのお知らせも、B の形で頼めます。」B の札をピンクで囲み、A の札を薄くする。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, Stage, colors, progress, useBeats, useTime } from "./lib/kit";

const lines = [
  "// A 禁止の指示",
  'system: "マークダウンを使わないでください",',
  "// B してほしい形の指示",
  'system: "段落がなめらかにつながる文章で書いてください",',
];

export default function Two({ beats }: MotionProps) {
  const at = useBeats(beats, 3);
  const time = useTime();
  const dimA = progress(at(4), 0, 0.4) * 0.6;
  const aBorder = progress(at(1), 0, 0.3) > 0.5 ? colors.error : colors.gray;
  const bBorder = progress(at(3), 0, 0.3) > 0.5 ? colors.ok : colors.gray;
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={24}
        y={380}
        width={976}
        fontSize={28}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1] },
          { at: beats[2].start, lines: [2, 3] },
        ]}
        underlines={[
          { line: 1, text: "使わないでください", color: colors.error, from: beats[0].start },
          { line: 3, text: "文章で書いてください", color: colors.ok, from: beats[2].start },
        ]}
      />
      <Card
        x={1400}
        y={300}
        w={780}
        h={190}
        title="A の応答の例"
        border={aBorder}
        amount={progress(at(0), 0.4, 0.4)}
        opacity={1 - dimA}
        rows={[
          { text: "・配送車の点検", size: 32 },
          { text: "・次の連絡は 17 時", size: 32 },
        ]}
      />
      <Card
        x={1400}
        y={680}
        w={780}
        h={190}
        title="B の応答の例"
        border={bBorder}
        amount={progress(at(2), 0.4, 0.4)}
        frame={progress(at(4), 0.3, 0.4)}
        rows={[
          { text: "配送車の点検のため、お届けが遅れています。", size: 28 },
          { text: "次の連絡は 17 時の予定です。", size: 28 },
        ]}
      />
    </Stage>
  );
}
