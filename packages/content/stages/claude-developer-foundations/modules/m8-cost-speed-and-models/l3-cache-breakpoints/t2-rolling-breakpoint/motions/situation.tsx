// 文と動きの対応 (場面 → やりたいこと → 問い。ブロックの列 1 つで見せる)
// 0 「注文サポートの会話の履歴は、10 個のブロックです。」紫のブロックが 10 個並び、「会話の履歴」の札。
// 1 「お客さまが続けて質問すると、5 個増えて 15 個になります。」青のブロックが 5 個足される。
// 2 「前の 10 個は、書き換えません。」1〜10 番に黒の括弧「そのまま」。
// 3 「前回の 10 個までは、読み込みたいと思います。」括弧が緑の「読み込み」に替わる。
// 4 「区切りは、どこに置けばよいでしょうか。」15 番の下に疑問の印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, Question, Stage, progress, useBeats } from "./lib/kit";
import { cellMid, Row, RowBracket, type RowSpec } from "./lib/row";

const ROW: RowSpec = { x0: 364, y: 480, pitch: 80, cell: 72, old: 10, numbers: true };

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats);
  const read = progress(at(3), 0, 0.4);
  const count = 10 * progress(at(0), 0, 0.8) + 5 * progress(at(1), 0, 0.6);
  return (
    <Stage>
      <Chip x={960} y={360} text="会話の履歴" font={32} h={56} amount={progress(at(0), 0, 0.4)} />
      <Row row={ROW} count={count} />
      <RowBracket
        row={ROW}
        from={0}
        to={9}
        kind="plain"
        text="そのまま"
        amount={progress(at(2), 0, 0.4) * (1 - read)}
      />
      <RowBracket row={ROW} from={0} to={9} kind="read" amount={read} />
      <Question x={cellMid(ROW, 14)} y={ROW.y + ROW.cell + 60} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
