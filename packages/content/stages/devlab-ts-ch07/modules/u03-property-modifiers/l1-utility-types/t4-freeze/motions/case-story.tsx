// 文と動きの対応 (全体 1920×960、下 120px は字幕の領域)。たとえの場面なので、コードの言葉は出さない。
// 0 「掲示ケースの一つには、「触らないでください」の貼り紙があります。」左のケースが出て、紫の貼り紙が付く。
// 1 「もう一つには、鍵がかかっています。」右のケースが出て、青い鍵が付く。
// 2 「貼り紙のケースは、開けようと思えば開けられて、日数を書き換えられます。」
//   左の扉が開き、日数が「14日」から「21日」(ピンク) に替わる。
// 3 「鍵のかかったケースは、開けられず、日数は十四日のままです。」右の扉は閉じたまま、日数をピンクの枠で囲む。
// 4 「貼り紙は読む人に頼る約束で、鍵は開かなくする仕組みです。」貼り紙と鍵を順にピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 左のケース [180,220,640,470]、貼り紙 [220,560,360,84]。
// 1: 0 に右のケース [1100,220,640,470]、鍵 [1360,535,120,150]。
// 2: 左の扉は縮み、日数 [240,260,245,140] が「21日」。
// 3: 右の日数の枠 [1130,250,300,220]。
// 4: 貼り紙の枠 [200,540,400,130]、鍵の枠 [1340,515,160,190]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Canvas,
  caseH,
  Display,
  easeOut,
  Frame,
  Notice,
  Padlock,
  pink,
  useMotionTime,
} from "./case-parts";

const left = { x: 180, y: 220 };
const right = { x: 1100, y: 220 };

export default function CaseStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [3.4, 2.2, 4.0, 3.8, 4.0]);
  const leftIn = easeOut(progress(0, 0, 0.5));
  const notice = easeOut(progress(0, 0.5, 0.9));
  const rightIn = easeOut(progress(1, 0, 0.5));
  const lock = easeOut(progress(1, 0.5, 0.9));
  const open = easeOut(progress(2, 0, 0.5));
  const change = easeOut(progress(2, 0.5, 0.9));
  const keep = easeOut(progress(3, 0.2, 0.6));
  const noticeFrame = easeOut(progress(4, 0, 0.3)) * (1 - easeOut(progress(4, 0.5, 0.7)));
  const lockFrame = easeOut(progress(4, 0.6, 0.9));
  return (
    <Canvas>
      <Display
        x={left.x}
        y={left.y}
        opacity={leftIn}
        open={open}
        daysOpacity={1 - change}
        newDays="21日"
        newDaysOpacity={change}
      />
      <Notice cx={left.x + 320} cy={left.y + caseH - 100} opacity={notice} />
      <Display x={right.x} y={right.y} opacity={rightIn} />
      <Padlock x={right.x + 260} y={right.y + caseH - 165} opacity={lock} />
      <Frame x={right.x + 30} y={right.y + 30} width={300} height={220} opacity={keep} />
      <Frame
        x={left.x + 20}
        y={left.y + caseH - 180}
        width={400}
        height={130}
        opacity={noticeFrame}
      />
      <Frame
        x={right.x + 240}
        y={right.y + caseH - 205}
        width={160}
        height={190}
        opacity={lockFrame}
        color={pink}
      />
    </Canvas>
  );
}
