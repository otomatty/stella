// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「閲覧席は、一人 60 分まで使えます。」天板の上に、空の 60 分の帯が出る (左端に 0 分、右端に 60 分)。
// 1 「先に 15 分、続けて 10 分使いました。」帯の左から、青のブロック「15 分」、続けて「10 分」が埋まる。
// 2 「受付で、残りの時間を案内したいと思います。」帯の残りの部分を紫の破線の枠で囲み、中に「残り」と出す。
// 3 「使った時間は、どこに覚えておけばよいでしょうか。」右端にピンクの「?」。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 帯 [410,565,1100,80] (下端は天板の上端 645)、「0 分」「60 分」 [410,520,1100,36]。
// 1: 0 に 青のブロック 15 分 [410,565,275,80]、10 分 [685,565,183,80]。
// 2: 1 に 破線の枠 [876,573,626,64]、「残り」の文字。
// 3: 2 に「?」 [1720,330,200,260] (白い地なし)。

import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";
import { Band, Canvas, japanese, pink, pop, useMotionTime } from "./minutes-parts";

export default function MinutesWishStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.5, 2.5, 1.2, 1.2]);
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
          <Band
            x={410}
            y={565}
            width={1100}
            height={80}
            labelY={535}
            labelSize={30}
            blockSize={36}
            labelBg
            show={progress(0, 0.1, 0.6)}
            first={progress(1, 0.1, 0.6)}
            second={progress(1, 1.2, 1.7)}
            dashed={progress(2, 0, 0.5)}
            restText={progress(2, 0.2, 0.7)}
          />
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
