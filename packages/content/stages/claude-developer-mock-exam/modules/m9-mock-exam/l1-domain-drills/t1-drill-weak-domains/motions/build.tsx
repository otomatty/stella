// 文と動きの対応 (左にコード、右に項目ごとの出どころ。コードの枠は [24,330,976,152]、1 行 48px)
// 0 「この教材では、1 問につき 1 行の記録を、控えと呼びます。」コードの枠 (見出しと控えの 2 行) が出る。
// 1 「最初の項目は、設問の冒頭にある分野の名前です。」2 行目を明るくし、D8 に灰色の下線。右に「分野」の行が出る。
// 2 「次の項目は、自分が選んだ案です。」右に紫の「採った案」の行が出る。
// 3 「正解の B ではなく、選んだ A を書きます。」A に紫の下線。行の文が「A」になる。
// 4 「次の項目は、見落とした条件です。」右に橙の「見落とした条件」の行が出る。
// 5 「感想ではなく、場面の事実で書きます。」結果を tool_use_id で結ぶ に橙の下線。行の文が事実になる。
// 6 「最後の項目は、戻るトピックです。」右に青の「戻るトピック」の行が出る。
// 7 「見落とした条件を教えているトピックの題を書きます。」結果を返す に青の下線。行の文が題になる。
// 8 「これで、次の解き直しで見る 1 行ができました。」見出しと 2 行目を明るくする。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 右の行 [1080,190,800,150]・[1080,360,800,150]・[1080,530,800,150]・[1080,700,800,150]

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "// 分野 | 採った案 | 見落とした条件 | 戻るトピック",
  "D8 | A | 結果を tool_use_id で結ぶ | 結果を返す",
];
const CONDITION = "結果を tool_use_id で結ぶ";

const rows = [
  { label: "分野", color: colors.muted, before: "設問の冒頭の「D8・ツールと MCP」", after: "" },
  { label: "採った案", color: colors.picked, before: "自分が選んだ案", after: "自分が選んだ「A」" },
  {
    label: "見落とした条件",
    color: colors.missed,
    before: "設問の場面から見つけた事実",
    after: `事実「${CONDITION}」`,
  },
  {
    label: "戻るトピック",
    color: colors.topic,
    before: "基礎のステージのトピック",
    after: "題「結果を返す」",
  },
];

export default function Build({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.2, 2.6, 2.0, 2.6, 2.0, 2.6, 2.0, 3.2, 3.0]);
  const enter = [
    progress(at(1), 0, 0.5),
    progress(at(2), 0, 0.5),
    progress(at(4), 0, 0.5),
    progress(at(6), 0, 0.5),
  ];
  const swap = [0, progress(at(3), 0, 0.4), progress(at(5), 0, 0.4), progress(at(7), 0, 0.4)];
  return (
    <Stage>
      <Appear x={512} y={406} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-512 -406)">
          <CodePane
            lines={code}
            x={24}
            y={330}
            width={976}
            fontSize={32}
            time={time}
            lit={[
              { at: beats[1].start, lines: [1] },
              { at: beats[8].start, lines: [0, 1] },
            ]}
            underlines={[
              { line: 1, text: "D8", color: colors.muted, from: beats[1].start },
              { line: 1, text: "A", color: colors.picked, from: beats[3].start },
              { line: 1, text: CONDITION, color: colors.missed, from: beats[5].start },
              { line: 1, text: "結果を返す", color: colors.topic, from: beats[7].start },
            ]}
          />
        </g>
      </Appear>
      {rows.map((row, i) => (
        <Appear key={row.label} x={1480} y={265 + i * 170} amount={enter[i]}>
          <g transform={`translate(-1480 ${-(265 + i * 170)})`}>
            <rect x={1080} y={190 + i * 170} width={800} height={150} rx={16} fill={colors.gray} />
            <g transform={`translate(1104 ${208 + i * 170})`}>
              <Chip label={row.label} color={row.color} />
            </g>
            <text
              x={1104}
              y={302 + i * 170}
              fontSize={30}
              fontWeight={700}
              fill={colors.ink}
              opacity={1 - swap[i]}
            >
              {row.before}
            </text>
            <text
              x={1104}
              y={302 + i * 170}
              fontSize={30}
              fontWeight={700}
              fill={colors.ink}
              opacity={swap[i]}
            >
              {row.after}
            </text>
          </g>
        </Appear>
      ))}
    </Stage>
  );
}
