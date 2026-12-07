// 文と動きの対応 (資料の種類と、位置の示し方の対応表)
// 0 「資料の種類で、位置の示し方が変わります。」左に資料の種類の札が 3 つ出る。
// 1 「テキストは、文字の範囲で示されます。」1 行目の右に、char_location と「文字の範囲」が出る。
// 2 「PDF は、ページの範囲で示されます。」2 行目の右に、page_location と「ページの範囲」が出る。
// 3 「自分で区切った資料は、ブロックの番号で示されます。」3 行目の右に、「ブロックの番号」が出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Card, colors, MONO } from "./lib/kit";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const rows = [
  { kind: "テキスト", type: "char_location", unit: "文字の範囲" },
  { kind: "PDF", type: "page_location", unit: "ページの範囲" },
  { kind: "自分で区切った資料", type: "", unit: "ブロックの番号" },
];
const Y = [300, 500, 700];

export default function Units({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 2.4, 2.4, 3.2]);
  return (
    <Stage>
      {rows.map((row, i) => {
        const shown = progress(at(i + 1), 0, 0.4);
        return (
          <g key={row.kind}>
            <Appear x={440} y={Y[i]} amount={progress(at(0), i * 0.4, 0.4)}>
              <Card
                width={520}
                lines={[row.kind]}
                font={36}
                fill={colors.violet}
                textColor="white"
              />
            </Appear>
            <Arrow x1={720} y1={Y[i]} x2={820} y2={Y[i]} amount={shown} color={colors.muted} />
            <Appear x={1360} y={Y[i]} amount={shown}>
              <rect x={-520} y={-62} width={1040} height={124} rx={18} fill={colors.gray} />
              <text
                x={-480}
                y={row.type ? -8 : 11}
                fontSize={32}
                fontWeight={700}
                fontFamily={row.type ? MONO : undefined}
                fill={row.type ? colors.amber : colors.ink}
              >
                {row.type || row.unit}
              </text>
              {row.type ? (
                <text x={-480} y={40} fontSize={30} fill={colors.ink}>
                  {row.unit}
                </text>
              ) : null}
            </Appear>
          </g>
        );
      })}
    </Stage>
  );
}
