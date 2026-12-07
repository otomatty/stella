// 文と動きの対応 (左にロボットの机、右にリクエスト 3 つ)
// 0 「注文サポートの system には、長い規則が入っています。」机とロボットが出て、1 行目に青の「規則」。
// 1 「質問が届くたびに、同じ規則を、毎回送っています。」1 行目に紫の質問。2・3 行目が青の規則と質問の組で順に出る。
// 2 「変わるのは、質問だけです。」紫の質問 3 つをピンクの枠で囲む。
// 3 「毎回送る同じ規則を、使い回したいと思います。」質問の枠が消え、青の規則 3 つをまとめてピンクの破線で囲む。
// 4 「どうすればよいでしょうか。」破線の枠の角に疑問の印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Desk } from "./lib/desk";
import { Focus, Question } from "./lib/parts";
import { RequestRow } from "./lib/request";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const ROWS = [330, 530, 730];
const QUESTIONS = ["返品の質問", "配送の質問", "住所の質問"];

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [2.8, 3.4, 1.8, 2.8, 1.6]);
  const varyFocus = progress(at(2), 0, 0.4) * (1 - progress(at(3), 0, 0.3));
  const frame = progress(at(3), 0.2, 0.5);
  return (
    <Stage>
      <Appear x={330} y={800} amount={progress(at(0), 0, 0.5)}>
        <Desk />
      </Appear>
      {ROWS.map((y, i) => (
        <RequestRow
          key={y}
          y={y}
          question={QUESTIONS[i]}
          fixed={i === 0 ? progress(at(0), 0.5, 0.5) : progress(at(1), 0.7 + i * 0.7, 0.4)}
          vary={i === 0 ? progress(at(1), 0.1, 0.4) : progress(at(1), 0.8 + i * 0.7, 0.4)}
          varyFocus={varyFocus}
        />
      ))}
      <Focus x={1060} y={255} width={380} height={550} amount={frame} dashed radius={24} />
      <Question x={1420} y={205} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
