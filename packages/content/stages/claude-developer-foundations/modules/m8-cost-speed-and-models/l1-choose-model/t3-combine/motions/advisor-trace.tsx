// 文と動きの対応 (1 件の難しい相談をたどる。用語の文は最後で、部品の beats に入らない)
// 0 「1 件の難しい相談を、たどってみます。」2 つの帯 (上: 安いモデル、下: 強いモデル) と、始点の「難しい相談」の札。
// 1 「安いモデルが、相談の処理を進めます。」上の帯に青い線が伸びる。
// 2 「難しい判断のところで、手が止まります。」線の端に「難しい判断」の札。
// 3 「ここで、強いモデルに助言を求めます。」下向きの矢印と「助言を求める」の札。下の帯の紫の札をピンクの枠で囲む。
// 4 「強いモデルが、助言を返します。」下の帯に短い紫の線、上向きの矢印と「助言」の札。
// 5 「安いモデルが、助言を受けて返信を仕上げます。」上の帯の線が右へ伸び、「返信」の札。
// 6 「この形を、アドバイザーと呼びます。」(term。部品の beats には入らない)
//
// 主な矩形 [x, y, 幅, 高さ]: 帯の札 [100,290,380,80]・[100,660,380,80]、上の線 y=330、下の線 y=700。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Arrow, colors, Pill, progress, Stage, useBeats } from "./lib/kit";
import { ModelTag } from "./lib/tags";

const X0 = 560;
const XA = 1140;
const XB = 1340;
const X1 = 1700;

export default function AdvisorTrace({ beats }: MotionProps) {
  const at = useBeats(beats, [3, 2.4, 2.6, 2.8, 2.4, 3.2]);
  const run1 = progress(at(1), 0.2, 1.6);
  const run2 = progress(at(5), 0.3, 1.2);
  return (
    <Stage>
      <ModelTag x={290} y={330} name="Claude Haiku 5.5" amount={progress(at(0), 0, 0.45)} />
      <ModelTag
        x={290}
        y={700}
        name="Claude Opus 5.5"
        strong
        amount={progress(at(0), 0.3, 0.45)}
        frame={progress(at(3), 0.4, 0.3) * (1 - progress(at(4), 0.4, 0.3))}
      />
      <Pill x={X0 + 40} y={250} text="難しい相談" font={34} amount={progress(at(0), 0.8, 0.45)} />
      <Appear amount={progress(at(0), 0.8, 0.45)}>
        <circle cx={X0} cy={330} r={14} fill={colors.ink} />
      </Appear>
      <line
        x1={X0}
        y1={330}
        x2={X0 + (XA - X0) * run1}
        y2={330}
        stroke={colors.speed}
        strokeWidth={14}
        strokeLinecap="round"
        opacity={run1 > 0 ? 1 : 0}
      />
      <Pill
        x={XA}
        y={250}
        text="難しい判断"
        font={34}
        fill={colors.cost}
        color="white"
        amount={progress(at(2), 0, 0.45)}
      />
      <Arrow x1={XA} y1={360} x2={XA} y2={650} draw={progress(at(3), 0, 0.6)} />
      <Pill x={XA - 150} y={510} text="助言を求める" font={32} amount={progress(at(3), 0.4, 0.4)} />
      <line
        x1={XA}
        y1={700}
        x2={XA + (XB - XA) * progress(at(4), 0, 0.5)}
        y2={700}
        stroke={colors.power}
        strokeWidth={14}
        strokeLinecap="round"
        opacity={progress(at(4), 0, 0.5) > 0 ? 1 : 0}
      />
      <Arrow x1={XB} y1={650} x2={XB} y2={360} draw={progress(at(4), 0.5, 0.6)} />
      <Pill x={XB + 100} y={510} text="助言" font={32} amount={progress(at(4), 0.9, 0.4)} />
      <line
        x1={XB}
        y1={330}
        x2={XB + (X1 - XB) * run2}
        y2={330}
        stroke={colors.speed}
        strokeWidth={14}
        strokeLinecap="round"
        opacity={run2 > 0 ? 1 : 0}
      />
      <Pill
        x={X1 + 100}
        y={330}
        text="返信"
        font={34}
        fill={colors.good}
        color="white"
        amount={progress(at(5), 1.3, 0.4)}
      />
    </Stage>
  );
}
