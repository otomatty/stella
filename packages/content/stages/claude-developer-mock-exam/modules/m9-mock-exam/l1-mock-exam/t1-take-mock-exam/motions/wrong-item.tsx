// 文と動きの対応 (間違えた設問 31)
// 0 「間違えた設問 31 は、在庫の照会に失敗する場面でした。」上に設問の文。3 択が順に出る。
// 1 「選んだ答えは A で、在庫 0 件として返すものでした。」A に「選んだ答え」の札。
// 2 「正解は B です。」B に緑の○。
// 3 「ツールが失敗したので、is_error を付けて返します。」B に「is_error を付ける」の札。A・C を薄くする。
// 4 「A は、接続できなかっただけで、在庫 0 件とは分かりません。」A に赤の✕。
// 5 「C は、失敗したときも、tool_result を返す必要があります。」C に赤の✕。
//
// 主な矩形 [x, y, 幅, 高さ]: 設問の文 [210,130,1500,150]、選択肢 3 件 [210,325,1500,150]〜[210,705,1500,150]。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Mark, Pill } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const rows = [
  { id: "A", text: "「在庫 0 件」と書き、is_error は付けずに返す" },
  { id: "B", text: "is_error を付け、接続できないことを書いて返す" },
  { id: "C", text: "tool_result は返さず、次の発言を待つ" },
];

export default function WrongItem({ beats }: MotionProps) {
  const at = useBeats(beats, [3.8, 3.4, 1.4, 3.2, 3.6, 3.6]);
  const dimA = progress(at(3), 0, 0.4) * (1 - progress(at(4), 0, 0.3));
  const dimC = progress(at(3), 0, 0.4) * (1 - progress(at(5), 0, 0.3));
  return (
    <Stage>
      <Appear x={960} y={190} amount={progress(at(0), 0, 0.5)}>
        <text textAnchor="middle" y={-20} fontSize={40} fontWeight={700} fill={colors.ink}>
          設問 31　在庫の照会に接続できません。
        </text>
        <text textAnchor="middle" y={40} fontSize={40} fontWeight={700} fill={colors.ink}>
          tool_result を、どう返しますか。
        </text>
      </Appear>
      {rows.map((r, i) => (
        <Appear
          key={r.id}
          x={960}
          y={400 + i * 190}
          amount={progress(at(0), 0.8 + i * 0.6, 0.45)}
          opacity={1 - (i === 0 ? dimA : i === 2 ? dimC : 0) * 0.55}
        >
          <rect x={-750} y={-75} width={1500} height={150} rx={20} fill={colors.gray} />
          <circle cx={-690} r={30} fill={colors.conn} />
          <text x={-690} y={12} textAnchor="middle" fontSize={34} fontWeight={600} fill="white">
            {r.id}
          </text>
          <text x={-630} y={12} fontSize={34} fontWeight={600} fill={colors.ink}>
            {r.text}
          </text>
          <Mark
            x={700}
            y={0}
            ok={i === 1}
            amount={progress(at(i === 0 ? 4 : i === 1 ? 2 : 5), 0.1, 0.3)}
          />
        </Appear>
      ))}
      <Pill
        x={1440}
        y={400}
        text="選んだ答え"
        font={24}
        fill="white"
        amount={progress(at(1), 0.1, 0.4)}
      />
      <Pill
        x={1440}
        y={590}
        text="is_error を付ける"
        font={24}
        fill="white"
        mono
        amount={progress(at(3), 0.2, 0.4)}
      />
    </Stage>
  );
}
