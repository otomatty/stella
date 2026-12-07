// 文と動きの対応 (左に台帳、右に取り出した 3 件)
// 0 「3 件の JSON は、どれもスキーマに合っています。」右に JSON の札が 3 件、順に出る。
// 1 「台帳には、注文 A-1042 の購入が 2 個と記録されています。」左に台帳の札が出る。
// 2 「スキーマでは、数の範囲までは決められません。」台帳の札と 3 件の個数をピンクで囲む。
// 3 「受付に渡してよいのは、どれでしょうか。」3 件の横にピンクの「?」(考える時間)。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { JsonCard } from "./lib/cards";
import { Card, Chip, QuestionMark, Stage, colors, progress, useBeats } from "./lib/kit";

const ys = [260, 470, 680];

export default function Guess({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 4, 3, 3]);
  return (
    <Stage>
      {ys.map((y, i) => (
        <g key={y}>
          <Chip
            x={620}
            y={y}
            text={`${i + 1} 件目`}
            color={colors.assistant}
            font={30}
            amount={progress(at(0), i * 0.5, 0.4)}
          />
          <JsonCard x={1230} y={y} w={800} index={i} amount={progress(at(0), 0.2 + i * 0.5, 0.4)} />
        </g>
      ))}
      <Card
        x={300}
        y={470}
        w={440}
        h={230}
        title="注文の台帳"
        amount={progress(at(1), 0, 0.4)}
        rows={[
          { text: "A-1042", mono: true, size: 32, color: colors.user, weight: 600 },
          { text: "購入は 2 個", size: 32 },
        ]}
        center
        frame={progress(at(2), 0.3, 0.4)}
      />
      <QuestionMark x={1790} y={540} amount={progress(at(3), 0, 0.4)} />
    </Stage>
  );
}
