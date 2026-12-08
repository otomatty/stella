// 文と動きの対応 (左にコード 6 行、右に T・value・fallback・戻り値の 4 枚の枠。T は紫、string・number・undefined は灰色、ピンクは強調)
// 0 「コードでは、型変数 T の後ろに、extends を書きます。」1 行目を明るくし、extends に灰色の下線。T の枠が出て、紫の「T」と「extends」が並ぶ。
// 1 「extends のあとに、string と number を、パイプ記号でつなぎます。」string | number に灰色の下線。灰色の「string」「|」「number」が出る。
// 2 「T には、文字列か数値のどちらかの型だけが入ります。」枠の下に「文字列か数値だけ」の注が出る。
// 3 「引数 value は、T か undefined です。」2 行目を明るくし、T に紫の下線。value の枠に紫の「T」「|」灰色の「undefined」が出る。
// 4 「引数 fallback は、同じ T です。」3 行目を明るくし、T に紫の下線。fallback の枠に紫の「T」が出る。
// 5 「戻り値も、同じ T です。」4 行目を明るくし、T に紫の下線。戻り値の枠に紫の「T」が出る。
// 6 「value が undefined のときは、fallback を返します。」5 行目を明るくする。fallback の「T」と戻り値の「T」がピンクの枠で囲まれる。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,300,1000,236]、1 行 36px)
// 0: T の枠 [1056,120,820,210]、T [1080,205,110,80]。
// 1: string [1380,205,190,80]、number [1640,205,190,80]。
// 2: 注 [1080,293,300,30]。
// 3: value の枠 [1056,350,820,170]、T [1080,420,110,80]、undefined [1290,420,290,80]。
// 4: fallback の枠 [1056,540,820,170]、T [1080,610,110,80]。
// 5: 戻り値の枠 [1056,730,820,170]、T [1080,800,110,80]。
// 6: fallback の T [1080,610,110,80]、戻り値の T [1080,800,110,80] に枠。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Canvas, Card, grey, Sign, Tile, useMotionTime, violet } from "./union-parts";

const lines = [
  "function valueOr<T extends string | number>(",
  "  value: T | undefined,",
  "  fallback: T,",
  "): T {",
  "  return value ?? fallback;",
  "}",
];

export default function UnionHow({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [3.0, 3.6, 3.2, 2.4, 2.2, 2.0, 3.4]);
  const tCard = progress(0, 0.3, 0.8);
  const extendsWord = progress(0, 0.9, 1.4);
  const union = progress(1, 0.5, 1.1);
  const note = progress(2, 0.4, 1.0);
  const valueCard = progress(3, 0.3, 0.8);
  const valueParts = progress(3, 0.9, 1.4);
  const fallbackCard = progress(4, 0.3, 0.8);
  const returnCard = progress(5, 0.3, 0.8);
  const result = progress(6, 0.5, 1.1);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={300}
        width={1000}
        fontSize={24}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[3].start, lines: [1] },
          { at: beats[4].start, lines: [2] },
          { at: beats[5].start, lines: [3] },
          { at: beats[6].start, lines: [4] },
        ]}
        underlines={[
          { line: 0, text: "extends", color: grey, from: beats[0].start + 0.8, to: beats[1].start },
          {
            line: 0,
            text: "string | number",
            color: grey,
            from: beats[1].start + 0.4,
            to: beats[3].start,
          },
          { line: 1, text: "T", color: violet, from: beats[3].start + 0.3, to: beats[4].start },
          { line: 2, text: "T", color: violet, from: beats[4].start + 0.3, to: beats[5].start },
          { line: 3, text: "T", color: violet, from: beats[5].start + 0.3, to: beats[6].start },
        ]}
      />
      <Card x={1056} y={120} width={820} height={210} title="T" opacity={tCard} />
      <Tile x={1080} y={205} width={110} label="T" tone="violet" opacity={tCard} />
      <text
        x={1215}
        y={245}
        dominantBaseline="central"
        fontFamily="'JetBrains Mono', 'Noto Sans JP'"
        fontWeight={700}
        fontSize={34}
        opacity={extendsWord}
        style={{ fontVariantLigatures: "none" }}
      >
        extends
      </text>
      <Tile x={1380} y={205} width={190} label="string" tone="grey" opacity={union} />
      <Sign x={1605} y={245} label="|" opacity={union} />
      <Tile x={1640} y={205} width={190} label="number" tone="grey" opacity={union} />
      <text
        x={1080}
        y={304}
        dominantBaseline="central"
        fontWeight={700}
        fontSize={28}
        fill={grey}
        opacity={note}
      >
        文字列か数値だけ
      </text>
      <Card x={1056} y={350} width={820} height={170} title="value" opacity={valueCard} />
      <Tile x={1080} y={420} width={110} label="T" tone="violet" opacity={valueParts} />
      <Sign x={1250} y={460} label="|" opacity={valueParts} />
      <Tile x={1290} y={420} width={290} label="undefined" tone="grey" opacity={valueParts} />
      <Card x={1056} y={540} width={820} height={170} title="fallback" opacity={fallbackCard} />
      <Tile
        x={1080}
        y={610}
        width={110}
        label="T"
        tone="violet"
        opacity={fallbackCard}
        frame={result}
      />
      <Card x={1056} y={730} width={820} height={170} title="戻り値" opacity={returnCard} />
      <Tile
        x={1080}
        y={800}
        width={110}
        label="T"
        tone="violet"
        opacity={returnCard}
        frame={result}
      />
    </Canvas>
  );
}
