// 文と動きの対応 (左は同じコード。cache_control の行だけ明るい。右に 1 回目・2 回目・3 回目の行と、期限の棒)
// 0 「5 分のキャッシュの書き込みは、通常の入力の 1.25 倍です。」1 行目が出て、右に「書き込み 1.25 倍」の札。
// 1 「読み込みは、通常の入力の 0.1 倍が基本です。」2 行目と「読み込み 0.1 倍」の札。
// 2 「同じ前半を何度も送る仕事ほど、費用と時間が減ります。」3 行目と「読み込み 0.1 倍」の札。
// 3 「キャッシュには、5 分の期限があります。」期限の棒が出て、空に向かって縮む。
// 4 「使うたびに、期限は延びます。」棒が満タンに戻り、ピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Tile } from "./lib/parts";
import { ExpiryBar, RequestRow } from "./lib/request";
import { progress, Stage, useBeats } from "./lib/shared";
import { useSeconds } from "./lib/time";

const LINES = [
  "system: [",
  "  {",
  '    type: "text",',
  "    text: rules,",
  '    cache_control: { type: "ephemeral" },',
  "  },",
  "],",
  'messages: [{ role: "user", content: question }],',
];
const ROWS = [220, 400, 580];
const TAG = { x: 1785, w: 190, h: 110 };

export default function CostAndTime({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.4, 2.8, 3.4, 2.4, 2.2]);
  const left = 1 - 0.85 * progress(at(3), 0.4, 1.6) + 0.85 * progress(at(4), 0.2, 0.6);
  const tags = [
    { lines: ["書き込み", "1.25 倍"], amount: progress(at(0), 0.5, 0.4) },
    { lines: ["読み込み", "0.1 倍"], amount: progress(at(1), 0.5, 0.4) },
    { lines: ["読み込み", "0.1 倍"], amount: progress(at(2), 0.5, 0.4) },
  ];
  const questions = ["返品の質問", "配送の質問", "住所の質問"];
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={300}
        width={976}
        time={time}
        lit={[{ at: beats[0].start, lines: [4] }]}
      />
      {ROWS.map((y, i) => (
        <RequestRow
          key={y}
          y={y}
          question={questions[i]}
          fixed={tags[i].amount}
          vary={tags[i].amount}
          frame={tags[i].amount}
        />
      ))}
      {ROWS.map((y, i) => (
        <Tile
          key={y}
          x={TAG.x}
          y={y}
          w={TAG.w}
          h={TAG.h}
          fill={colors.gray}
          lines={tags[i].lines}
          font={28}
          color={colors.ink}
          amount={tags[i].amount}
        />
      ))}
      <ExpiryBar
        x={1080}
        y={770}
        w={720}
        left={left}
        amount={progress(at(3), 0, 0.4)}
        focus={progress(at(4), 0.9, 0.3)}
      />
    </Stage>
  );
}
