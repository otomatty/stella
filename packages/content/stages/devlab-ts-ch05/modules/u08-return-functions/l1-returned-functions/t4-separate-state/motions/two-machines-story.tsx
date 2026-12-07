// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域。発券機と札は 0.85 倍)
// 始めから 東の発券機 (窓は 12)・札「東の窓口」・札「西の窓口」・付箋 east・立っている札「11」「12」がある。
// 0 「西の窓口には、発券機をもう 1 台置きます。」西の発券機が上から降り、窓には 10。紫の付箋 west が出る。
// 1 「西の発券機では、中の番号が 10 から始まります。」西の窓をピンクの枠で囲む。東の窓は 12 のまま。
// 2 「西のボタンを押すと、西の番号だけが 11 に進みます。」西のボタンが押され、窓が 10 → 11。
//   札「11」が西の出口から出て脇に立つ。東の窓 (12) は動かない。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (付箋は回転前)
// 0: 西の発券機 [1207,254,306,391]、(札「西の窓口」 [1250,180,220,56] は始めから)、付箋 west [1030,461,156,68]。
// 1: 西の窓の強調枠 [1247,288,226,141]。
// 2: 札「11」 [1535,484,128,162]。西の窓は 11。

import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";
import {
  easeInOut,
  eastX,
  Label,
  Machine,
  machineW,
  position,
  Sticker,
  Ticket,
  ticketW,
  westX,
} from "./desk-parts";
import { useMotionTime } from "./issuers-parts";

export default function TwoMachinesStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.3, 0.7, 1.2]);
  const westFrom = westX + (machineW - ticketW) / 2;
  const westPress = Math.sin(Math.PI * progress(2, 0, 0.2));
  const westValue = 10 + easeInOut(progress(2, 0.1, 0.4));
  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position(0, 0, 1920, 960)} />
      <div style={{ ...position(0, 0, 1920, 960), overflow: "hidden" }}>
        <Machine x={eastX} drop={1} value={12} press={0} focus={0} />
        <Machine
          x={westX}
          drop={progress(0, 0, 0.45)}
          value={westValue}
          press={westPress}
          focus={progress(1, 0, 0.4)}
        />
        <Ticket n={11} from={0} rest={735} feed={1} slide={1} stand={1} />
        <Ticket n={12} from={0} rest={873} feed={1} slide={1} stand={1} />
        <Ticket
          n={11}
          from={westFrom}
          rest={1535}
          feed={progress(2, 0.4, 0.6)}
          slide={easeInOut(progress(2, 0.6, 0.9))}
          stand={easeInOut(progress(2, 0.9, 1.15))}
        />
        <Label text="東の窓口" x={450} reveal={1} />
        <Label text="西の窓口" x={1250} reveal={1} />
        <Sticker name="east" x={225} y={461} reveal={1} />
        <Sticker name="west" x={1030} y={461} reveal={progress(0, 0.8, 1.15)} />
      </div>
    </div>
  );
}
