// 文と動きの対応 (左にコード、右に型の札と値の札)
// 0 「引数 slip の型に、Slip を使います。」5 行目を明るくし、slip: Slip にすみれ色の下線。すみれ色の型のパネル Slip (札 3 つ) が出ている (前の場面の終わりと同じ)。
// 1 「makeSlip が返した値を、そのまま渡せます。」8 行目を明るくし、makeSlip(7, 10) に青の下線。青の値のパネルに札 3 つが出る。
// 2 「更新すると、renewed だけが true になります。」6 行目を明るくし、renewed: true にピンクの下線。結果のパネルに札 3 つが出て、renewed だけがピンク。
// 3 「表示すると、型の札と値が三つずつそろいました。」8 行目を明るくする。型のパネル・値のパネル・結果のパネルが 3 つともそろって見える。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,200,976,~370])
// 0: 型のパネル [1044,170,832,190]、札 [1068,250,248,80]・[1336,250,248,80]・[1604,250,248,80]。
// 1: 値のパネル [1044,400,832,190]、札は y=480。
// 2: 結果のパネル [1044,630,832,190]、札は y=710。renewed の札 [1604,710,248,80] がピンク。
// 3: 3 つのパネルに札が 3 つずつ。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  Panel,
  pink,
  rowX,
  SlipCanvas,
  SlipCode,
  Tag,
  typeTexts,
  useMotionTime,
  valueTexts,
  violet,
  white,
} from "./slip-parts";

const resultTexts = ["bookId: 7", "dueDay: 24", "renewed: true"] as const;

export default function SlipCheck({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [2.4, 3.0, 3.4, 3.6]);
  const glow = progress(0, 0.2, 0.6);
  const values = progress(1, 0.3, 0.8);
  const valueTag = (index: number) => progress(1, 0.5 + 0.3 * index, 0.9 + 0.3 * index);
  const result = progress(2, 0.2, 0.6);
  const resultTag = (index: number) => progress(2, 0.4 + 0.3 * index, 0.8 + 0.3 * index);
  const all = progress(3, 0.2, 0.6);
  return (
    <SlipCanvas>
      <SlipCode
        time={time}
        lit={[
          { at: beats[0].start, lines: [4] },
          { at: beats[1].start, lines: [7] },
          { at: beats[2].start, lines: [5] },
          { at: beats[3].start, lines: [7] },
        ]}
        underlines={[
          { line: 4, text: "slip: Slip", color: violet, from: beats[0].start, to: beats[1].start },
          {
            line: 7,
            text: "makeSlip(7, 10)",
            color: blue,
            from: beats[1].start,
            to: beats[2].start,
          },
          { line: 5, text: "renewed: true", color: pink, from: beats[2].start, to: beats[3].start },
        ]}
      />
      <Panel y={170} height={190} color={violet} title="Slip" glow={glow * (1 - values)} />
      {typeTexts.map((text, index) => (
        <Tag
          key={text}
          x={rowX(index)}
          y={250}
          width={248}
          height={80}
          text={text}
          color={violet}
          fill={white}
        />
      ))}
      <Panel y={400} height={190} color={blue} title="makeSlip(7, 10)" opacity={values} />
      {valueTexts.map((text, index) => (
        <Tag
          key={text}
          x={rowX(index)}
          y={480}
          width={248}
          height={80}
          text={text}
          color={blue}
          fill={white}
          opacity={valueTag(index)}
        />
      ))}
      <Panel y={630} height={190} color={blue} title="renew の結果" opacity={result} glow={0} />
      {resultTexts.map((text, index) => (
        <Tag
          key={text}
          x={rowX(index)}
          y={710}
          width={248}
          height={80}
          text={text}
          color={index === 2 ? pink : blue}
          fill={index === 2 ? pink : white}
          textColor={index === 2 ? white : "#0E0E10"}
          opacity={resultTag(index)}
        />
      ))}
      <g opacity={all}>
        <text x={1460} y={880} fontSize={30} fontWeight={700} fill={violet} textAnchor="middle">
          型の札と値が 3 つずつ
        </text>
      </g>
    </SlipCanvas>
  );
}
