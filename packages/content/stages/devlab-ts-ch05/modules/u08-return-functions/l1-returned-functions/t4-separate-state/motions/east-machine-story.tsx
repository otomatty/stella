// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域。発券機と札は 0.85 倍)
// 0 「東の窓口に、席の番号札を出す発券機があります。」東の発券機が上から降り、窓には 10 が入っている。灰の札「東の窓口」が上に出る。
// 1 「ボタンを 2 回押すと、中の番号は 12 まで進みます。」紫の付箋 east を東のボタンの脇に貼る。
//   ボタンが 2 回押され、窓が 10 → 11 → 12。札「11」「12」が順に出口から出て、脇の天板に並んで立つ。
// 2 「西の窓口でも、番号札を 11 から出したいと思います。」灰の札「西の窓口」が先に出て、続けて西の側 (札「11」の立つ位置) に、薄い札「11」とピンクの破線の枠が出る。西の発券機はまだ出ない。
// 3 「西の番号は、どう用意すればよいでしょうか。」西の側の空いた所にピンクの「?」を出す。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (付箋は回転前)
// 0: 東の発券機 [407,254,306,391]、札「東の窓口」 [450,180,220,56]。
// 1: 0 に付箋 east [225,461,156,68]、札「11」 [735,484,128,162]、札「12」 [873,484,128,162]。窓は 12。
// 2: 1 に 札「西の窓口」 [1250,180,220,56]、薄い札「11」 [1535,484,128,162] (不透明度 0.35) と破線の枠 [1527,476,144,178]。
// 3: 2 に「?」 [1250,330,240,260] (札「西の窓口」の下)。

import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";
import {
  centeredText,
  easeInOut,
  easeOut,
  eastX,
  Label,
  Machine,
  machineW,
  position,
  Sticker,
  Ticket,
  ticketH,
  ticketW,
} from "./desk-parts";
import { pink, useMotionTime } from "./issuers-parts";

export default function EastMachineStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.0, 2.5, 1.5, 1.0]);
  const eastFrom = eastX + (machineW - ticketW) / 2;
  const press1 = Math.sin(Math.PI * progress(1, 0.3, 0.5));
  const press2 = Math.sin(Math.PI * progress(1, 1.3, 1.5));
  const eastValue = 10 + easeInOut(progress(1, 0.42, 0.7)) + easeInOut(progress(1, 1.4, 1.7));
  const wish = easeOut(progress(2, 0.4, 0.9));
  const question = easeOut(progress(3, 0, 0.4));
  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position(0, 0, 1920, 960)} />
      <div style={{ ...position(0, 0, 1920, 960), overflow: "hidden" }}>
        <Machine
          x={eastX}
          drop={progress(0, 0, 0.45)}
          value={eastValue}
          press={Math.max(press1, press2)}
          focus={0}
        />
        <Ticket
          n={11}
          from={eastFrom}
          rest={735}
          feed={progress(1, 0.7, 0.9)}
          slide={easeInOut(progress(1, 0.9, 1.2))}
          stand={easeInOut(progress(1, 1.2, 1.45))}
        />
        <Ticket
          n={12}
          from={eastFrom}
          rest={873}
          feed={progress(1, 1.7, 1.9)}
          slide={easeInOut(progress(1, 1.9, 2.2))}
          stand={easeInOut(progress(1, 2.2, 2.45))}
        />
        <Ticket
          n={11}
          from={1535}
          rest={1535}
          feed={wish}
          slide={1}
          stand={1}
          opacity={0.35 * wish}
        />
        <div
          style={{
            ...position(1527, 645 - ticketH - 8, ticketW + 16, ticketH + 16),
            border: `4px dashed ${pink}`,
            borderRadius: 14,
            boxSizing: "border-box",
            opacity: wish,
          }}
        />
        <Label text="東の窓口" x={450} reveal={progress(0, 0.5, 0.9)} />
        <Label text="西の窓口" x={1250} reveal={progress(2, 0, 0.35)} />
        <Sticker name="east" x={225} y={461} reveal={progress(1, 0, 0.3)} />
        <div
          style={{
            ...position(1250, 330, 240, 260),
            ...centeredText,
            borderRadius: 40,
            background: "rgba(255,255,255,0.92)",
            color: pink,
            fontFamily: "Noto Sans JP",
            fontSize: 220,
            fontWeight: 700,
            opacity: question,
            transform: `scale(${0.9 + 0.1 * question})`,
          }}
        >
          ?
        </div>
      </div>
    </div>
  );
}
