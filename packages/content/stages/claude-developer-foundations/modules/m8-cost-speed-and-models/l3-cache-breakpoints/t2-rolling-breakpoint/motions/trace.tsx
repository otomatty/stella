// 文と動きの対応 (左にコード、右にブロックの列。コードは書き換えない)
// 0 「コードでは、最後のブロックに区切りを置きます。」3・4 行目を明るくし、history に紫・question に青の下線。
// 1 「ターン 1 は 10 ブロックで、10 番に区切りがあります。」1 行目の列が出て、10 番の下に区切り。
// 2 「前の書き込みはないので、10 番までを書き込みます。」1〜10 番に黒の括弧「書き込み」。
// 3 「ターン 2 は 15 ブロックで、区切りは 15 番に動きます。」2 行目の列 (紫 10 個、青 5 個) が出て、15 番の下に区切り。
// 4 「15 番には書き込みがないので、1 つずつ戻って探します。」ピンクの枠が 15 番から 10 番へ 1 つずつ戻る。
// 5 「10 番で、ターン 1 の書き込みが見つかります。」枠が 10 番に残り、ターン 1 の区切りから点線が降りる。
// 6 「10 番までは読み込み、11 から 15 番は書き込みます。」2 行目に緑の括弧「読み込み」と黒の括弧「書き込み」。
// 7 (term) 「最後へ動いていく区切りを、ここではローリングの区切りと呼びます。」部品の beats には入らない。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Stage, progress, useBeats, useSeconds } from "./lib/kit";
import { cellMid, Row, RowBracket, RowFlag, RowRing, type RowSpec } from "./lib/row";

const ROW1: RowSpec = { x0: 990, y: 330, pitch: 58, cell: 52, old: 0, numbers: true };
const ROW2: RowSpec = { x0: 990, y: 640, pitch: 58, cell: 52, old: 10, numbers: true };
const LINES = [
  "messages: [",
  "  ...history,",
  '  { role: "user", content: [',
  '    { type: "text", text: question,',
  '      cache_control: { type: "ephemeral" } },',
  "  ] },",
  "],",
];

export default function Trace({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  // 15 番 (添字 14) から 10 番 (添字 9) へ、1 つずつ戻る。
  const walk = progress(at(4), 0.25, 0.75);
  const ringAt = 14 - Math.min(5, Math.floor(walk * 6));
  const ring = progress(at(4), 0, 0.3);
  const x = cellMid(ROW1, 9);
  const link = progress(at(5), 0, 0.5);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={380}
        width={880}
        time={time}
        lit={[{ at: beats[0].start, lines: [3, 4] }]}
        underlines={[
          { line: 1, text: "history", color: colors.violet, from: beats[0].start },
          { line: 3, text: "question", color: colors.blue, from: beats[0].start },
        ]}
      />
      <text
        x={990}
        y={246}
        fontSize={34}
        fontWeight={700}
        fill={colors.ink}
        opacity={progress(at(1), 0, 0.4)}
      >
        ターン 1
      </text>
      <Row row={ROW1} count={10 * progress(at(1), 0, 0.6)} />
      <RowFlag row={ROW1} at={9} amount={progress(at(1), 0.3, 0.4)} />
      <RowBracket row={ROW1} from={0} to={9} kind="write" amount={progress(at(2), 0, 0.4)} />
      <text
        x={990}
        y={556}
        fontSize={34}
        fontWeight={700}
        fill={colors.ink}
        opacity={progress(at(3), 0, 0.4)}
      >
        ターン 2
      </text>
      <Row row={ROW2} count={15 * progress(at(3), 0, 0.7)} />
      <RowFlag row={ROW2} at={14} amount={progress(at(3), 0.4, 0.4)} />
      <RowRing row={ROW2} at={ringAt} amount={ring} />
      <line
        x1={x}
        y1={ROW1.y + ROW1.cell + 80}
        x2={x}
        y2={ROW2.y - 10}
        stroke={colors.accent}
        strokeWidth={5}
        strokeDasharray="10 8"
        opacity={link * (1 - progress(at(6), 0, 0.3))}
      />
      <RowBracket row={ROW2} from={0} to={9} kind="read" amount={progress(at(6), 0, 0.4)} />
      <RowBracket row={ROW2} from={10} to={14} kind="write" amount={progress(at(6), 0.2, 0.4)} />
    </Stage>
  );
}
