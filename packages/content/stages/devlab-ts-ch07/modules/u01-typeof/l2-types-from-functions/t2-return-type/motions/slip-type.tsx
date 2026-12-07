// 文と動きの対応 (左にコード、右に関数の型と戻り値の型の 2 段の図)。動画の文は 5 つで、5 つ目 (term) は beats に入らない。
// 0 「コードでは、貸出票を作る関数は makeSlip です。」1〜3 行目を明るくし、makeSlip に青の下線。青のパネル makeSlip が出る (引数 2 つの枠・戻り値の枠は空の破線)。
// 1 「この関数は、戻り値に型を書いていません。」1 行目を明るくする。戻り値の枠がピンクになり、「型の指定なし」が出る。
// 2 「まず、typeof makeSlip で、関数全体の型を作ります。」4 行目を明るくし、typeof makeSlip に青の下線。パネルの題が typeof makeSlip になり、戻り値の枠に札 3 つが順に出る。
// 3 「その戻り値の部分だけを取り出して、Slip と名付けます。」4 行目の ReturnType<typeof makeSlip> にすみれ色の下線。引数の枠が薄くなり、札「ReturnType」と、すみれ色のパネル Slip が出る。戻り値の札 3 つが、パネル Slip に写る。
// (term) 「戻り値の型を取り出す型は、ReturnType です。」用語は beats に入らないので、3 の文が終わってから、
//   4 行目の ReturnType にピンクの下線を引き、札「ReturnType」をピンクの枠で強調する。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,200,976,~370])
// 0: 青のパネル [1044,170,832,320]、引数の枠 [1068,226,300,240]、戻り値の枠 [1432,226,420,240]。
// 1: 戻り値の枠がピンク。
// 2: 戻り値の札 [1448,270,388,56]・[1448,336,388,56]・[1448,402,388,56]。
// 3: 札「ReturnType」 [1400,530,460,52]、パネル Slip [1044,620,832,230]、札 [1068,700,248,80]・[1336,700,248,80]・[1604,700,248,80]。

import { interpolate } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  grey,
  Mono,
  Panel,
  paper,
  pink,
  rowX,
  SlipCanvas,
  SlipCode,
  Tag,
  typeTexts,
  useMotionTime,
  violet,
  white,
} from "./slip-parts";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const lerp = (from: number, to: number, p: number) => from + (to - from) * p;
const argTexts = ["bookId: number", "today: number"] as const;
const returnY = (index: number) => 270 + 66 * index;

export default function SlipType({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [3.0, 2.5, 3.5, 4.5]);
  const panel = progress(0, 0.3, 0.8);
  const noType = progress(1, 0.2, 0.6);
  const typeofTitle = progress(2, 0, 0.4);
  const tag = (index: number) => progress(2, 0.5 + 0.35 * index, 0.9 + 0.35 * index);
  const dim = progress(3, 0, 0.4);
  const banner = progress(3, 0.1, 0.5);
  const slipPanel = progress(3, 0.3, 0.7);
  const move = (index: number) => progress(3, 0.8 + 0.25 * index, 1.5 + 0.25 * index);
  const emphasis = interpolate(time, [beats[3].end + 0.3, beats[3].end + 0.7], [0, 1], clamp);
  return (
    <SlipCanvas>
      <SlipCode
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2] },
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [3] },
        ]}
        underlines={[
          { line: 0, text: "makeSlip", color: blue, from: beats[0].start, to: beats[2].start },
          {
            line: 3,
            text: "typeof makeSlip",
            color: blue,
            from: beats[2].start,
            to: beats[3].start,
          },
          {
            line: 3,
            text: "ReturnType<typeof makeSlip>",
            color: violet,
            from: beats[3].start,
          },
          { line: 3, text: "ReturnType", color: pink, from: beats[3].end + 0.3 },
        ]}
      />
      <g opacity={panel}>
        <Panel y={170} height={320} color={blue} title="" glow={0} />
        <g opacity={1 - typeofTitle}>
          <Mono x={1068} y={204} fill={blue}>
            makeSlip
          </Mono>
        </g>
        <g opacity={typeofTitle}>
          <Mono x={1068} y={204} fill={blue}>
            typeof makeSlip
          </Mono>
        </g>
        <g opacity={dim === 0 ? 1 : 1 - 0.7 * dim}>
          <rect
            x={1068}
            y={226}
            width={300}
            height={240}
            rx={18}
            fill={paper}
            stroke={grey}
            strokeWidth={2}
          />
          <text
            x={1088}
            y={252}
            fontSize={24}
            fontWeight={700}
            fill="#6B6B75"
            dominantBaseline="central"
          >
            引数
          </text>
          {argTexts.map((text, index) => (
            <Tag
              key={text}
              x={1084}
              y={278 + 80 * index}
              width={268}
              height={64}
              text={text}
              fill={white}
            />
          ))}
        </g>
        <path
          d="M1380 346 H1420 M1408 334 L1420 346 L1408 358"
          fill="none"
          stroke="#0E0E10"
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x={1432}
          y={226}
          width={420}
          height={240}
          rx={18}
          fill={paper}
          stroke={noType > 0 && typeofTitle < 1 ? pink : grey}
          strokeWidth={noType > 0 && typeofTitle < 1 ? 5 : 2}
          strokeDasharray={typeofTitle < 1 ? "12 8" : undefined}
        />
        <text
          x={1452}
          y={252}
          fontSize={24}
          fontWeight={700}
          fill="#6B6B75"
          dominantBaseline="central"
        >
          戻り値
        </text>
        <text
          x={1642}
          y={360}
          fontSize={34}
          fontWeight={700}
          fill={pink}
          textAnchor="middle"
          dominantBaseline="central"
          opacity={noType * (1 - typeofTitle)}
        >
          型の指定なし
        </text>
        {typeTexts.map((text, index) => (
          <Tag
            key={text}
            x={1448}
            y={returnY(index)}
            width={388}
            text={text}
            fill={white}
            opacity={tag(index)}
          />
        ))}
      </g>
      <g opacity={banner}>
        <rect x={1400} y={530} width={460} height={52} rx={26} fill={violet} />
        <rect
          x={1394}
          y={524}
          width={472}
          height={64}
          rx={32}
          fill="none"
          stroke={pink}
          strokeWidth={5}
          opacity={emphasis}
        />
        <Mono x={1630} y={557} fill={white} anchor="middle">
          ReturnType
        </Mono>
        <path
          d="M1630 588 V612 M1618 602 L1630 614 L1642 602"
          fill="none"
          stroke={violet}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <Panel y={620} height={230} color={violet} title="Slip" opacity={slipPanel} />
      {typeTexts.map((text, index) => (
        <Tag
          key={text}
          x={lerp(1448, rowX(index), move(index))}
          y={lerp(returnY(index), 700, move(index))}
          width={lerp(388, 248, move(index))}
          height={lerp(56, 80, move(index))}
          text={text}
          color={violet}
          fill={white}
          opacity={move(index) > 0 ? 1 : 0}
        />
      ))}
    </SlipCanvas>
  );
}
