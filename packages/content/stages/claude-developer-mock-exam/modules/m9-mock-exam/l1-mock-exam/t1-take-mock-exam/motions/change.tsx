// 文と動きの対応 (左にコード、右に条件の図)
// 0 「同じ型の結果で、条件を変えて確かめます。」コードの枠が出る。全行を明るくする。
// 1 「照会に接続できないときは、is_error に true を付けます。」4 行目を明るくし、is_error に紫の下線。右上に「接続できない」の札と「is_error: true」。
// 2 「では、照会は成功して、在庫が 0 件だったらどうでしょうか。」右下に「照会は成功、在庫 0 件」の札と、ピンクの「?」。
// 3 「この場合、ツールは失敗していません。」下の札の条件をピンクの枠で囲む。
// 4 「だから、is_error は付けません。」4 行目を「// is_error は付けない」に書き換える。下の札の「?」が「is_error は付けない」になる。
// 5 「本文には、在庫が 0 件だと書きます。」5 行目の本文を書き換え、content に青の下線。
// 6 「条件が変われば、返し方も変わります。」4・5 行目を明るくする。
//
// 主な矩形 [x, y, 幅, 高さ]: コードの枠 [24,350,976,362]、条件の札 [1060,300,800,200]・[1060,560,800,200]。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, MONO } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useTime } from "./lib/shared";

const lines = [
  "{",
  '  type: "tool_result",',
  "  tool_use_id: block.id,",
  "  is_error: true,",
  '  content: "在庫を照会できません",',
  "}",
];

export default function Change({ beats }: MotionProps) {
  const time = useTime();
  const at = useBeats(beats, [2.2, 3.6, 3.8, 2.4, 2.0, 2.6, 2.4]);
  const verdict = progress(at(4), 0.3, 0.4);
  return (
    <Stage>
      <Appear x={512} y={530} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-512 -530)">
          <CodePane
            lines={lines}
            x={24}
            y={350}
            width={976}
            fontSize={34}
            time={time}
            lit={[
              { at: beats[1].start, lines: [3] },
              { at: beats[5].start, lines: [4] },
              { at: beats[6].start, lines: [3, 4] },
            ]}
            underlines={[
              {
                line: 3,
                text: "is_error",
                color: colors.conn,
                from: beats[1].start,
                to: beats[4].start,
              },
              { line: 4, text: "content", color: colors.zero, from: beats[5].start },
            ]}
            swaps={[
              { line: 3, to: "  // is_error は付けない", at: beats[4].start },
              { line: 4, to: '  content: "在庫は 0 件です",', at: beats[5].start },
            ]}
          />
        </g>
      </Appear>
      <Appear x={1460} y={400} amount={progress(at(1), 0.3, 0.5)}>
        <rect x={-400} y={-100} width={800} height={200} rx={20} fill={colors.gray} />
        <text x={-360} y={-20} fontSize={40} fontWeight={700} fill={colors.conn}>
          接続できない
        </text>
        <text x={-360} y={50} fontSize={36} fontWeight={600} fontFamily={MONO} fill={colors.ink}>
          is_error: true
        </text>
      </Appear>
      <Appear x={1460} y={660} amount={progress(at(2), 0, 0.5)}>
        <rect x={-400} y={-100} width={800} height={200} rx={20} fill={colors.gray} />
        <text x={-360} y={-20} fontSize={40} fontWeight={700} fill={colors.zero}>
          照会は成功、在庫 0 件
        </text>
        <rect
          x={-376}
          y={-62}
          width={500}
          height={64}
          rx={12}
          fill="none"
          stroke={colors.accent}
          strokeWidth={4}
          opacity={progress(at(3), 0, 0.3)}
        />
        <text
          x={300}
          y={60}
          fontSize={110}
          fontWeight={700}
          fill={colors.accent}
          opacity={progress(at(2), 0.8, 0.3) * (1 - verdict)}
        >
          ?
        </text>
        <text x={-360} y={50} fontSize={36} fontWeight={600} fill={colors.ink} opacity={verdict}>
          is_error は付けない
        </text>
      </Appear>
    </Stage>
  );
}
