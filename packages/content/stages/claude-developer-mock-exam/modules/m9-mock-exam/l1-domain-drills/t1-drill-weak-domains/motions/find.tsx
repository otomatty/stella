// 文と動きの対応 (左にコード、右に図。コードの枠は [24,300,976,281]、1 行 45px)
// 0 「条件は、正解の B のコードから探します。」コードの枠が出る。
// 1 「結果は、tool_result ブロックで返します。」1 行目を明るくし、tool_result に灰色の下線。図に tool_result のカードが出る。
// 2 「ブロックには、tool_use_id の項目があります。」2 行目を明るくし、tool_use_id に橙の下線。カードの ID の行が橙になる。
// 3 「値は、Claude が呼び出しを求めた tool_use の ID です。」図の上に tool_use のカードが出て、ID の行が橙。
// 4 「この ID で、結果と呼び出しが結ばれます。」2 つの ID を橙の線が結び、「同じ ID」の字が出る。
// 5 「見落とした条件は、結果を tool_use_id で結ぶことでした。」橙の札「見落とした条件」と文が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// tool_use のカード [1090,250,780,170] (札は上に 44)、tool_result のカード [1090,590,780,170]、橙の線 x=1600 の y=430〜540

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, MONO } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "{",
  '  "type": "tool_result",',
  '  "tool_use_id": "toolu_01A09q90qw90lq917835lq9",',
  '  "content": "R17: 発送済み"',
  "}",
];
const ID = "toolu_01A09q90qw90lq917835lq9";

export default function Find({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.4, 2.4, 2.6, 3.0, 2.6, 3.4]);
  const useCard = progress(at(3), 0, 0.5);
  const resultCard = progress(at(1), 0.3, 0.5);
  const resultId = progress(at(2), 0.3, 0.4);
  const useId = progress(at(3), 0.3, 0.4);
  const join = progress(at(4), 0, 0.6);
  const mix = (amount: number) => (amount > 0.5 ? colors.missed : colors.ink);
  return (
    <Stage>
      <Appear x={512} y={440} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-512 -440)">
          <CodePane
            lines={code}
            x={24}
            y={300}
            width={976}
            time={time}
            lit={[
              { at: beats[1].start, lines: [1] },
              { at: beats[2].start, lines: [2] },
              { at: beats[3].start, lines: [2] },
              { at: beats[4].start, lines: [2] },
              { at: beats[5].start, lines: [2] },
            ]}
            underlines={[
              { line: 1, text: "tool_result", color: colors.muted, from: beats[1].start },
              { line: 2, text: "tool_use_id", color: colors.missed, from: beats[2].start },
            ]}
          />
        </g>
      </Appear>
      <Appear x={1480} y={335} amount={useCard}>
        <g transform="translate(-1480 -335)">
          <g transform="translate(1090 206)">
            <Chip label="tool_use" color={colors.muted} />
          </g>
          <rect x={1090} y={250} width={780} height={170} rx={16} fill={colors.gray} />
          <text x={1114} y={315} fontSize={28} fontFamily={MONO} fill={mix(useId)}>
            id: {ID}
          </text>
          <text x={1114} y={375} fontSize={28} fill={colors.ink}>
            注文 R17 を調べる呼び出し
          </text>
        </g>
      </Appear>
      <Appear x={1480} y={675} amount={resultCard}>
        <g transform="translate(-1480 -675)">
          <g transform="translate(1090 546)">
            <Chip label="tool_result" color={colors.muted} />
          </g>
          <rect x={1090} y={590} width={780} height={170} rx={16} fill={colors.gray} />
          <text x={1114} y={655} fontSize={26} fontFamily={MONO} fill={mix(resultId)}>
            tool_use_id: {ID}
          </text>
          <text x={1114} y={715} fontSize={28} fill={colors.ink}>
            R17: 発送済み
          </text>
        </g>
      </Appear>
      <g opacity={join}>
        <path d="M 1600 430 V 536" stroke={colors.missed} strokeWidth={6} strokeLinecap="round" />
        <text x={1630} y={495} fontSize={30} fontWeight={700} fill={colors.missed}>
          同じ ID
        </text>
      </g>
      <Appear x={1480} y={860} amount={progress(at(5), 0, 0.5)}>
        <g transform="translate(-1480 -860)">
          <g transform="translate(1090 810)">
            <Chip label="見落とした条件" color={colors.missed} />
          </g>
          <text x={1090} y={925} fontSize={32} fontWeight={700} fill={colors.ink}>
            結果を tool_use_id で結ぶ
          </text>
        </g>
      </Appear>
    </Stage>
  );
}
