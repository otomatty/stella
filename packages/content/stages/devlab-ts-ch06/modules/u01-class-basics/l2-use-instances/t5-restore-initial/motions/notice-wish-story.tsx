// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「窓口の案内は、ふだん「返却窓口」です。」天板の上に案内の札が出て、「返却窓口」と書かれる。
// 1 「窓口を閉める間は、案内を「閉室中」に切り替えます。」札の文字が「閉室中」に替わる (前の文字は消える)。
// 2 「窓口を開け直すとき、元の案内に戻したいと思います。」札の右に破線の枠の札と薄い「返却窓口」。札から破線の枠へピンクの矢印。
// 3 「元の案内は、どこに覚えておけばよいでしょうか。」右端にピンクの「?」 (白い地なし)。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 案内の札 [410,495,440,150] (下端は天板の上端 645)、文字「返却窓口」。
// 1: 札の文字が「閉室中」。
// 2: 1 に 破線の札 [1100,495,440,150]、薄い「返却窓口」 (不透明度 0.3)、矢印 [870,570] → [1090,570]。
// 3: 2 に「?」 [1720,330,200,260] (白い地なし)。

import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";
import { Canvas, japanese, pink, pop, Sign, useMotionTime } from "./notice-parts";

export default function NoticeWishStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.5, 1.8, 1.8, 1.5]);
  const sign = progress(0, 0.1, 0.6);
  const change = progress(1, 0.1, 0.6);
  const ghost = progress(2, 0.1, 0.6);
  const arrow = progress(2, 0.3, 0.8);
  const question = progress(3, 0, 0.4);
  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img
        src={desk}
        alt=""
        style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 960 }}
      />
      <div style={{ position: "absolute", left: 0, top: 0 }}>
        <Canvas clear>
          <Sign
            x={410}
            y={495}
            width={440}
            height={150}
            show={sign}
            texts={[
              ["返却窓口", 1 - change],
              ["閉室中", change],
            ]}
          />
          <Sign
            x={1100}
            y={495}
            width={440}
            height={150}
            show={ghost}
            dashed
            texts={[["返却窓口", 0.3]]}
          />
          <g style={pop(arrow, 980, 570)}>
            <path
              d="M870 570 H1068"
              stroke={pink}
              strokeWidth={8}
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M1050 548 L1090 570 L1050 592"
              stroke={pink}
              strokeWidth={8}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>
          <text
            x={1820}
            y={460}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={220}
            fontWeight={700}
            fontFamily={japanese}
            fill={pink}
            style={pop(question, 1820, 460)}
          >
            ?
          </text>
        </Canvas>
      </div>
    </div>
  );
}
