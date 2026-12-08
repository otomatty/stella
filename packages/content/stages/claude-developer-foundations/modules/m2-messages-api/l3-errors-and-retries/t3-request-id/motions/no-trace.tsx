// 文と動きの対応 (場面 → やりたいこと → 問い。1 つのイラスト)
// 0 「注文サポートで、注文 R42 の呼び出しが失敗しました。」ログの枠と、エラーの行が 1 つ出る。
// 1 「ログには、時刻とエラーという言葉だけが残っています。」同じ形のエラーの行が 3 つに増える。
// 2 「サポートに問い合わせようとしても、どのリクエストか示せません。」右にサポートの枠と吹き出し「どのリクエスト？」。
// 3 「失敗した 1 回を、ログから特定できるようにしたいと思います。」1 行目をピンクの枠で囲み、横にピンクの破線の札の枠が出る。
// 4 「何を残せばよいでしょうか。」破線の枠にピンクの「?」が出る。
//
// 主な矩形 [x, y, 幅, 高さ]: ログの行 [110,300,800,90]・[110,420,800,90]・[110,540,800,90]、サポート [1200,330,520,300]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { LogRow, LogTitle } from "./lib/log";
import { Box, colors, Label, Question } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function NoTrace({ beats }: MotionProps) {
  const at = useBeats(beats, [2.8, 3.0, 3.4, 3.4, 1.4]);
  const rows = ["21:04 エラー", "21:05 エラー", "21:06 エラー"];
  return (
    <Stage>
      <LogTitle amount={progress(at(0), 0, 0.4)} />
      {rows.map((text, i) => (
        <LogRow
          key={text}
          y={300 + i * 120}
          text={text}
          error
          amount={i === 0 ? progress(at(0), 0.3, 0.5) : progress(at(1), 0.2 + i * 0.4, 0.45)}
          frame={i === 0 ? progress(at(3), 0.2, 0.4) : 0}
        />
      ))}
      <Box x={1460} y={480} width={520} height={300} amount={progress(at(2), 0, 0.5)}>
        <Label y={-70} text="サポート" size={36} />
        <rect x={-210} y={-30} width={420} height={110} rx={16} fill={colors.gray} />
        <Label y={40} text="どのリクエストですか？" size={32} />
      </Box>
      <Appear x={1010} y={345} amount={progress(at(3), 0.4, 0.4)}>
        <rect
          x={-70}
          y={-45}
          width={140}
          height={90}
          rx={14}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
          strokeDasharray="12 10"
        />
      </Appear>
      <Question x={1010} y={345} amount={progress(at(4), 0, 0.4)} r={34} />
    </Stage>
  );
}
