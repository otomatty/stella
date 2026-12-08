// 文と動きの対応 (左に実行の記録、右に規程の順番と実際の順番)
// 0 「規程では、照合、到着確認、計算の順に進めます。」1 行目を明るくし、右上に「規程の順番」の 3 枚の札。
// 1 「実行の記録では、先に計算が行われています。」2 行目を明るくし、右下に「実際の順番」の札 (計算・照合・到着確認)。「計算」をピンクの枠で囲む。
// 2 「このとき、注文は、まだ照合されていません。」2 行目のまま。「計算」の札に赤の✕。
// 3 「三つの段は、どれも記録に残っています。」2〜4 行目を明るくし、3 枚の札の上に緑の○。
// 4 「それでも、順番が規程と違っています。」全行を明るくし、ピンクの「順番が違う」の札。
// (用語「監査」の文は共通処理が重ねて出すので、この部品の beats には入らない。以降の番号は beats の添字)
// 5 「エージェントは、次の段を毎回選ぶので、順番が変わることがあります。」紫の「次の段は、Claude が選ぶ」の札。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, Label } from "./lib/figure";
import { Chip, colors, Cross, Ring } from "./lib/parts";
import { pulseOf } from "./lib/pulse";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const log = [
  "規程: 照合 → 到着確認 → 計算",
  "09:10 計算: R12 の返金額は 3,200 円",
  "09:11 照合: R12 は一致",
  "09:12 到着確認: R12 は到着済み",
];
const XS = [1230, 1460, 1690];
const rule = ["照合", "到着確認", "計算"];
const actual = ["計算", "照合", "到着確認"];

export default function Trace({ beats }: MotionProps) {
  const at = useBeats(beats, [4.4, 3.8, 3.6, 3.8, 3.0, 4.6]);
  const time = useSeconds();
  return (
    <Stage>
      <CodePane
        lines={log}
        x={24}
        y={380}
        width={976}
        time={time}
        fontSize={28}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
          { at: beats[3].start, lines: [1, 2, 3] },
          { at: beats[4].start, lines: [0, 1, 2, 3] },
        ]}
      />
      <Label x={1460} y={210} text="規程の順番" size={32} amount={progress(at(0), 0, 0.4)} />
      {rule.map((t, i) => (
        <Card
          key={t}
          x={XS[i]}
          y={300}
          w={190}
          h={90}
          title={t}
          color={colors.ink}
          size={28}
          amount={progress(at(0), 0.3 + i * 0.3, 0.4)}
        />
      ))}
      <Label x={1460} y={470} text="実際の順番" size={32} amount={progress(at(1), 0, 0.4)} />
      {actual.map((t, i) => (
        <Card
          key={t}
          x={XS[i]}
          y={600}
          w={190}
          h={90}
          title={t}
          color={i === 0 ? colors.accent : colors.ink}
          size={28}
          amount={progress(at(1), 0.3 + i * 0.3, 0.4)}
          frame={i === 0 ? pulseOf(at, 1) : 0}
        />
      ))}
      <Cross
        x={XS[0] + 70}
        y={522}
        amount={progress(at(2), 0.2, 0.3) * (1 - progress(at(3), 0, 0.2))}
        size={20}
      />
      {XS.map((x, i) => (
        <Ring key={x} x={x + 70} y={522} size={20} amount={progress(at(3), 0.2 + i * 0.3, 0.3)} />
      ))}
      <Chip
        x={1460}
        y={780}
        text="順番が違う"
        color={colors.accent}
        solid
        amount={progress(at(4), 0.2, 0.4)}
      />
      <Chip
        x={1460}
        y={880}
        text="次の段は、Claude が選ぶ"
        color={colors.claude}
        solid
        amount={progress(at(5), 0.4, 0.4)}
      />
    </Stage>
  );
}
