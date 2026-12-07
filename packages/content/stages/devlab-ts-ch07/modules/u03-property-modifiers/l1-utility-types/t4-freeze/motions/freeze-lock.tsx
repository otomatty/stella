// 文と動きの対応 (左にコード、右に図)。用語の文 (最後の文) は beats に入らない。前の場面の終わりの絵から始める。
// 0 「そこで、貼り紙の行を、鍵の Object.freeze に書き換えます。」3 行目を明るくし、その行を書き換える。
//   紫の貼り紙が消えて青い鍵「Object.freeze」が出る。札の days は 14 に戻る。
// 1 「スプレッド構文で写した新しいオブジェクトを、凍結します。」3 行目の { ...RULES } に青の下線。札の枠が青くなる。
// 2 「同じ書き換えの行を、もう一度実行します。」4・5 行目を明るくし、右上に鉛筆とピンクの禁止の印が出る。
// 3 「読み出すと、days は 14 のままです。」6 行目を明るくして書き換え (=> 14)。days の枠をピンクで囲む。
// (term) 「Object.freeze で値を凍結すると、実行時にも書き換えを止められます。」画面が暗くなり用語だけが出る。動きなし。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 鍵 [1080,250,430,80]。札 [1080,360,780,330]。
// 1: 札の枠 (青) [1080,360,780,330]。
// 2: 鉛筆と禁止の印 [1590,160,220,200]。
// 3: days の枠 [1100,440,360,230]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  Canvas,
  cardX,
  easeOut,
  Frame,
  Mono,
  Padlock,
  pink,
  readonlyLines,
  RulesCard,
  slotRects,
  useMotionTime,
  violet,
  white,
} from "./case-parts";

export default function FreezeLock({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [3.6, 3.4, 2.8, 3.0]);
  const swap = easeOut(progress(0, 0.5, 0.9));
  const copy = easeOut(progress(1, 0.2, 0.6));
  const blocked = easeOut(progress(2, 0.3, 0.8));
  const daysFrame = easeOut(progress(3, 0.2, 0.6));
  const slot = slotRects[0];
  return (
    <Canvas>
      <CodePane
        lines={readonlyLines}
        x={24}
        y={300}
        width={976}
        fontSize={30}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [3, 4] },
          { at: beats[3].start, lines: [5] },
        ]}
        underlines={[
          { line: 2, text: "Object.freeze", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 2, text: "{ ...RULES }", color: blue, from: beats[1].start, to: beats[2].start },
        ]}
        swaps={[
          { line: 2, to: "const board = Object.freeze({ ...RULES });", at: beats[0].start + 0.4 },
          { line: 5, to: "console.log(board.days); // => 14", at: beats[3].start },
        ]}
      />
      <RulesCard
        title="board"
        days="21"
        daysAlt="14"
        daysAltOpacity={swap}
        altColor={"#0E0E10"}
        stroke={copy > 0.5 ? blue : "#0E0E10"}
      />
      <g opacity={1 - swap}>
        <rect
          x={cardX}
          y={250}
          width={320}
          height={80}
          rx={14}
          fill={white}
          stroke={violet}
          strokeWidth={5}
        />
        <Mono x={cardX + 160} y={290} size={38} fill={violet} anchor="middle">
          Readonly
        </Mono>
      </g>
      <g opacity={swap}>
        <rect
          x={cardX}
          y={250}
          width={430}
          height={80}
          rx={14}
          fill={white}
          stroke={blue}
          strokeWidth={5}
        />
        <g transform={`translate(${cardX + 16} 254) scale(0.45)`}>
          <Padlock x={0} y={0} />
        </g>
        <Mono x={cardX + 90} y={290} size={36} fill={blue}>
          Object.freeze
        </Mono>
      </g>
      <g opacity={blocked} transform="translate(1700 262)">
        <g transform="rotate(-35) scale(0.55)">
          <rect x={-120} y={-22} width={190} height={44} rx={8} fill="#3A3A44" />
          <polygon points="70,-22 125,0 70,22" fill="#0E0E10" />
        </g>
        <circle r={78} fill="none" stroke={pink} strokeWidth={10} />
        <line
          x1={-55}
          y1={-55}
          x2={55}
          y2={55}
          stroke={pink}
          strokeWidth={10}
          strokeLinecap="round"
        />
      </g>
      <Frame
        x={slot.x - 10}
        y={slot.y - 10}
        width={slot.width + 20}
        height={slot.height + 20}
        opacity={daysFrame}
      />
    </Canvas>
  );
}
