// 文と動きの対応 (左にコード、右に図。コードの枠は [60,300,940,~460]、1 行 48px)
// 0 「応答に、引用の情報が付いています。」1・2 行目を明るくする。上に青の答えのカードが出る。
// 1 「テキストの資料では、位置が文字の番号で示されます。」3 行目を明るくし、char_location に橙の下線。規約のシートと橙の札「文字の位置」が出る。
// 2 「cited_text には、引用された本文が入ります。」4 行目を明るくする。シートの 2 行目に橙の帯が付く。
// 3 「document_index は、何番目の資料かを表します。」5 行目を明るくし、document_index に紫の下線。カードからシートへ紫の矢印と札「文書 0」が出る。
// 4 「start_char_index と end_char_index は、文字の範囲です。」6・7 行目を明るくする。2 行目の右に橙の札「20 〜 38」が出る。
// 5 「この範囲をたどれば、規約の該当箇所を開けます。」全行を明るくし、2 行目にピンクの枠が付く。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Card, colors, Pill, Sheet } from "./lib/kit";
import { clauses } from "./lib/clauses";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  '{ "type": "text", "text": "30 日以内です。",',
  '  "citations": [ {',
  '    "type": "char_location",',
  '    "cited_text": "届いてから 30 日以内",',
  '    "document_index": 0,',
  '    "start_char_index": 20,',
  '    "end_char_index": 38 } ] }',
];

export default function Trace({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.4, 3.2, 3.0, 3.0, 3.4, 3.0]);
  return (
    <Stage>
      <text x={60} y={250} fontSize={26} fill={colors.ink}>
        応答のテキストブロック
      </text>
      <CodePane
        lines={code}
        x={60}
        y={280}
        width={940}
        fontSize={32}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [4] },
          { at: beats[4].start, lines: [5, 6] },
          { at: beats[5].start, lines: [0, 1, 2, 3, 4, 5, 6] },
        ]}
        underlines={[
          { line: 2, text: "char_location", color: colors.amber, from: beats[1].start + 0.5 },
          { line: 4, text: "document_index", color: colors.violet, from: beats[3].start + 0.5 },
        ]}
      />
      <Appear x={1440} y={140} amount={progress(at(0), 0.2, 0.45)}>
        <Card
          width={400}
          lines={["30 日以内です。"]}
          font={32}
          fill={colors.blue}
          textColor="white"
        />
      </Appear>
      <Appear x={1440} y={430} amount={progress(at(1), 0.2, 0.45)}>
        <Sheet
          width={780}
          title="返品規約"
          rows={clauses.slice(0, 4).map((text, i) => ({
            text,
            color: i === 1 ? colors.amber : undefined,
            amount: i === 1 ? progress(at(2), 0.2, 0.4) : 0,
          }))}
        />
      </Appear>
      <Appear x={1300} y={640} amount={progress(at(1), 0.7, 0.4)}>
        <Pill text="文字の位置" color={colors.amber} mono={false} />
      </Appear>
      <Arrow
        x1={1440}
        y1={192}
        x2={1440}
        y2={262}
        amount={progress(at(3), 0, 0.4)}
        color={colors.violet}
      />
      <Appear x={1480} y={232} amount={progress(at(3), 0.4, 0.4)}>
        <Pill text="文書 0" color={colors.violet} mono={false} />
      </Appear>
      <Appear x={1500} y={640} amount={progress(at(4), 0, 0.4)}>
        <Pill text="20 〜 38" color={colors.amber} mono={false} />
      </Appear>
      <g opacity={progress(at(5), 0, 0.4)}>
        <rect
          x={1060}
          y={408}
          width={760}
          height={52}
          rx={12}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
        />
      </g>
    </Stage>
  );
}
