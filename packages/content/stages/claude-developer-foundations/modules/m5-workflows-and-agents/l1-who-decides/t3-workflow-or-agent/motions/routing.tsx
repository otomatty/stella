// 文と動きの対応 (左にコード、右に図)
// 0 「2 つ目の、問い合わせの振り分けは、まず種類を分類します。」1 行目を明るくし classify に紫の下線。右上に「種類を分類する」の札 (紫)。
// (用語「ルーティング」の文は共通処理が重ねて出すので、この部品の beats には入らない。以降の番号は beats の添字)
// 1 「種類ごとに、決めた処理へ進みます。」2〜4 行目を明るくし、分類の札から「配送」「返品」「その他」の札へ矢印。
// 2 「どの種類の扱いも、前もってコードに書けます。」4 行すべてを明るくし、青の「前もって書ける」の札。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card } from "./lib/figure";
import { Arrow, Chip, colors } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "const kind = await classify(inquiry);",
  'if (kind === "shipping") return shipping(inquiry);',
  'if (kind === "return") return returns(inquiry);',
  "return other(inquiry);",
];
const X = 1460;
const branches = [
  { x: 1220, title: "配送" },
  { x: 1460, title: "返品" },
  { x: 1700, title: "その他" },
];

export default function Routing({ beats }: MotionProps) {
  const at = useBeats(beats, [4.4, 3.0, 3.6]);
  const time = useSeconds();
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={400}
        width={976}
        time={time}
        fontSize={28}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1, 2, 3] },
          { at: beats[2].start, lines: [0, 1, 2, 3] },
        ]}
        underlines={[{ line: 0, text: "classify", color: colors.claude, from: beats[0].start }]}
      />
      <Card
        x={X}
        y={270}
        w={460}
        h={120}
        title="種類を分類する"
        sub="Claude"
        color={colors.claude}
        size={36}
        amount={progress(at(0), 0.4, 0.4)}
      />
      {branches.map((b, i) => (
        <g key={b.title}>
          <Card
            x={b.x}
            y={620}
            w={200}
            h={110}
            title={b.title}
            color={colors.app}
            size={34}
            amount={progress(at(1), 0.2 + i * 0.3, 0.4)}
          />
          <Arrow
            from={{ x: X, y: 335 }}
            to={{ x: b.x, y: 555 }}
            color={colors.claude}
            draw={progress(at(1), 0.2 + i * 0.3, 0.4)}
            width={6}
          />
        </g>
      ))}
      <Chip
        x={X}
        y={860}
        text="前もって書ける"
        color={colors.app}
        solid
        amount={progress(at(2), 0.2, 0.4)}
      />
    </Stage>
  );
}
