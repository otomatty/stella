// 文と動きの対応 (左にコード、右に図)。how の図と同じ形の札を使う。
// 0 「結果は、picture が 0、novel が 2、guide が 1 です。」9 行目を明るくし、counts の札 (青、0・2・1) が出る。
// 1 「genre は、三つのジャンルのどれかに限られます。」1・6 行目を明るくし、genre に紫の下線。
//   紫の札 Genre (picture・novel・guide の三つの枠) が counts の上に出る。
// 2 「三つのジャンルの札は、どれも用意してあります。」3〜5 行目を明るくし、counts に青の下線。
//   Genre の三つの枠から counts の三つの枠へ、紫の矢印が 1 本ずつ伸びる。
// 3 「だから、札が無い場合に備える書き方は、要りません。」7 行目を明るくする。下に「counts[genre] ?? 0」が出て、
//   「?? 0」にピンクの取り消し線と ✕ が付く。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,180,976,446])
// 0: counts の札 [1044,400,832,190] (0・2・1)。
// 1: 0 に Genre の札 [1044,170,832,190]。
// 2: 矢印 3 本 (各枠の右寄り) [1246,342,24,96]・[1514,342,24,96]・[1782,342,24,96]。
// 3: 「counts[genre] ?? 0」 [1068,680,700,60]、✕ [1700,680,60,60]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  CardFrame,
  CountCanvas,
  CountCode,
  Mono,
  Slot,
  blue,
  genreNames,
  ink,
  pink,
  slotX,
  useMotionTime,
  violet,
} from "./count-parts";

const finals = ["0", "2", "1"] as const;

export default function CountWhy({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 0.8, 1.2, 1.2]);
  const result = progress(0);
  const genre = progress(1);
  const arrow = (index: number) => progress(2, 0.3 * index, 0.3 * index + 0.4);
  const note = progress(3, 0, 0.4);
  const cross = progress(3, 0.4, 0.8);
  return (
    <CountCanvas>
      <CountCode
        time={time}
        lit={[
          { at: beats[0].start, lines: [8] },
          { at: beats[1].start, lines: [0, 5] },
          { at: beats[2].start, lines: [2, 3, 4] },
          { at: beats[3].start, lines: [6] },
        ]}
        underlines={[
          { line: 5, text: "genre", color: violet, from: beats[1].start, to: beats[2].start },
          { line: 2, text: "counts", color: blue, from: beats[2].start, to: beats[3].start },
        ]}
      />
      <CardFrame y={170} color={violet} name="Genre" opacity={genre} />
      {genreNames.map((name, index) => (
        <Slot key={name} index={index} y={170} value={name} valueColor={violet} opacity={genre} />
      ))}
      <CardFrame y={400} color={blue} name="counts" opacity={result} />
      {genreNames.map((name, index) => (
        <Slot
          key={name}
          index={index}
          y={400}
          name={name}
          value={finals[index]}
          valueColor={blue}
          opacity={result}
        />
      ))}
      {genreNames.map((name, index) => {
        const p = arrow(index);
        const x = slotX(index) + 190;
        return (
          <g
            key={name}
            opacity={p}
            fill="none"
            stroke={violet}
            strokeWidth={6}
            strokeLinecap="round"
          >
            <path d={`M${x} 342 V ${342 + 80 * p}`} />
            <path d={`M${x - 12} 410 L${x} 424 L${x + 12} 410`} opacity={p > 0.9 ? 1 : 0} />
          </g>
        );
      })}
      <g opacity={note}>
        <Mono x={1068} y={710} size={40} fill={ink}>
          counts[genre]
        </Mono>
        <Mono x={1068 + 14 * 24} y={710} size={40} fill={pink}>
          ?? 0
        </Mono>
        <line
          x1={1068 + 14 * 24 - 8}
          y1={710}
          x2={1068 + 14 * 24 + 4 * 24 + 8}
          y2={710}
          stroke={pink}
          strokeWidth={6}
          strokeLinecap="round"
          opacity={cross}
        />
        <g opacity={cross} stroke={pink} strokeWidth={8} strokeLinecap="round">
          <path d="M1530 686 L1566 734" />
          <path d="M1566 686 L1530 734" />
        </g>
      </g>
    </CountCanvas>
  );
}
