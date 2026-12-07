// 文と動きの対応 (左に指示のコード、右に返信の形)
// 0 「窓口の ID を、タグで一度だけ囲むように頼みます。」2〜3 行目を明るくし、<team> に紫の下線。右に返信の札が出る。
// 1 「返信の先頭に、タグで囲まれた ID が付きます。」返信の札の 1 行目 (タグの行) をピンクで囲む。
// 2 「あとに続く理由の文は、読む場所に入れません。」理由の 2 行を薄くし、「読まない」の札。
// 3 「理由に別の窓口名があっても、読み間違えません。」理由の中の「配送」に赤い取り消し線。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, Chip, Stage, colors, progress, useBeats, useTime } from "./lib/kit";

const lines = [
  "const system =",
  '  "担当窓口の ID を <team> タグで一度だけ囲み、" +',
  '  "そのあとに理由を書いてください。";',
];
const X = 1450;
const SY = 469;

export default function Tag({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3, 3.4, 3.4]);
  const time = useTime();
  const dim = progress(at(2), 0, 0.4);
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={24}
        y={400}
        width={976}
        fontSize={28}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1, 2] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [2] },
        ]}
        underlines={[{ line: 1, text: "<team>", color: colors.assistant, from: beats[0].start }]}
      />
      <Card
        x={X}
        y={470}
        w={820}
        h={220}
        title="Claude の返信"
        amount={progress(at(0), 0.6, 0.4)}
        rows={[
          { text: "<team>RETURNS</team>", mono: true, size: 32, color: colors.assistant },
          { text: "最初は配送かと思いましたが、", size: 30, opacity: 1 - dim * 0.6 },
          { text: "返品の問い合わせなので、返品窓口です。", size: 30, opacity: 1 - dim * 0.6 },
        ]}
      />
      <rect
        x={X - 390}
        y={392}
        width={780}
        height={64}
        rx={12}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={progress(at(1), 0.2, 0.4) * (1 - progress(at(2), 0, 0.3))}
      />
      <Chip
        x={X + 285}
        y={520}
        text="読まない"
        color="#8A8A93"
        font={26}
        amount={progress(at(2), 0.3, 0.4)}
      />
      <line
        x1={X - 296}
        x2={X - 296 + 66 * progress(at(3), 0.2, 0.4)}
        y1={SY}
        y2={SY}
        stroke={colors.error}
        strokeWidth={7}
        strokeLinecap="round"
      />
    </Stage>
  );
}
