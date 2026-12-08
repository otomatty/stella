// 文と動きの対応 (左にコード、右に 35 個のブロックの列。コードは書き換えない)
// 0 「ターン 3 では、一度に増えて 35 ブロックになりました。」列が出て (紫 15 個、青 20 個)、35 番の下に区切り。3・4 行目を明るくする。
// 1 「探す範囲は、区切りを含めて 20 か所までです。」16〜35 番に黒の括弧「20 か所」。
// 2 「ターン 2 の書き込みは 15 番で、範囲の外です。」15 番にピンクの枠と、点線の札「ターン 2 の書き込み」。
// 3 「そのため、読み込みは外れてしまいます。」札の下に赤い ✕。
// 4 「15 番にも区切りを置けば、そこから探せます。」15 番の下に区切りが出て、1〜15 番に黒の括弧「ここから探す」。✕ と点線の札は消える。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Chip, colors, Stage, progress, useBeats, useSeconds } from "./lib/kit";
import { cellMid, Row, RowBracket, RowFlag, RowRing, type RowSpec } from "./lib/row";

const ROW: RowSpec = { x0: 990, y: 500, pitch: 25, cell: 21, old: 15 };
const LINES = [
  "messages: [",
  "  ...history,",
  '  { role: "user", content: [',
  '    { type: "text", text: question,',
  '      cache_control: { type: "ephemeral" } },',
  "  ] },",
  "],",
];

export default function Window({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const fix = progress(at(4), 0, 0.4);
  const out = progress(at(2), 0, 0.4) * (1 - fix);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={380}
        width={880}
        time={time}
        lit={[{ at: beats[0].start, lines: [3, 4] }]}
      />
      <Row row={ROW} count={35 * progress(at(0), 0, 0.8)} />
      <RowFlag row={ROW} at={34} amount={progress(at(0), 0.5, 0.4)} text="区切り 35" shift={70} />
      <RowBracket
        row={ROW}
        from={15}
        to={34}
        kind="plain"
        text="20 か所"
        amount={progress(at(1), 0, 0.4)}
      />
      <RowRing row={ROW} at={14} amount={out} />
      <Chip
        x={cellMid(ROW, 14)}
        y={ROW.y + ROW.cell + 60}
        text="ターン 2 の書き込み"
        font={24}
        pad={20}
        h={44}
        dashed
        amount={progress(at(2), 0, 0.4)}
        opacity={1 - fix}
      />
      <Appear
        x={cellMid(ROW, 14)}
        y={ROW.y + ROW.cell + 130}
        amount={progress(at(3), 0, 0.4) * (1 - fix)}
      >
        <path
          d="M -18 -18 L 18 18 M 18 -18 L -18 18"
          fill="none"
          stroke={colors.red}
          strokeWidth={6}
          strokeLinecap="round"
        />
      </Appear>
      <RowFlag row={ROW} at={14} amount={fix} text="区切り 15" />
      <RowBracket row={ROW} from={0} to={14} kind="plain" text="ここから探す" amount={fix} />
    </Stage>
  );
}
