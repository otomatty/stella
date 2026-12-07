// 文と動きの対応 (左に CLAUDE.md、右に 3 つの作業)
// 0 「そこで、在庫レポートの手順を、CLAUDE.md に書いてみます。」手順の 4 行 (3〜6 行目) を明るくし CLAUDE.md に青の下線。右に「在庫レポート」の作業。
// 1 「CLAUDE.md は、どの作業でも、始めるたびに読み込まれます。」1 行目を明るくする。残りの 2 つの作業が出る。
// 2 「在庫レポートの作業では、この手順が役に立ちます。」手順の行を明るくする。1 つ目の作業に青い紙が届く。
// 3 「配送先の修正でも、返品の文面でも、同じ手順が届きます。」2・3 つ目の作業に青い紙が届く。
// 4 「関係のない作業にも、長い手順を毎回読ませてしまいます。」2・3 つ目の紙に赤い ✕。
//
// 主な矩形 [x, y, 幅, 高さ]: コード [24,300,976,330]、作業 3 つ [1110,285,720,170] から 220 おき。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, XMark } from "./lib/parts";
import { CardSheet, SessionCard } from "./lib/sessions";
import { progress, Stage, useBeats, useTime } from "./lib/shared";

const LINES = [
  "# CLAUDE.md",
  "日付は YYYY-MM-DD で書く。",
  "## 在庫レポートの手順",
  "1. 倉庫ごとに在庫を集計する",
  "2. 補充が必要な商品を並べる",
  "3. 報告の書式にまとめる",
];

export default function ClaudeMdFail({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.4, 2.6, 3.6, 3.6]);
  const time = useTime();
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={24}
        y={300}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2, 3, 4, 5] },
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [2, 3, 4, 5] },
          { at: beats[3].start, lines: [0, 2, 3, 4, 5] },
          { at: beats[4].start, lines: [2, 3, 4, 5] },
        ]}
        underlines={[{ line: 0, text: "CLAUDE.md", color: colors.blue, from: beats[0].start }]}
      />
      <SessionCard index={0} amount={progress(at(0), 0.3, 0.4)}>
        <CardSheet color={colors.blue} amount={progress(at(2), 0.3, 0.4)} />
      </SessionCard>
      <SessionCard index={1} amount={progress(at(1), 0.4, 0.4)}>
        <CardSheet color={colors.blue} amount={progress(at(3), 0.2, 0.4)} />
        <XMark x={250} y={0} amount={progress(at(4), 0.3, 0.3)} size={34} />
      </SessionCard>
      <SessionCard index={2} amount={progress(at(1), 0.8, 0.4)}>
        <CardSheet color={colors.blue} amount={progress(at(3), 0.8, 0.4)} />
        <XMark x={250} y={0} amount={progress(at(4), 0.6, 0.3)} size={34} />
      </SessionCard>
    </Stage>
  );
}
