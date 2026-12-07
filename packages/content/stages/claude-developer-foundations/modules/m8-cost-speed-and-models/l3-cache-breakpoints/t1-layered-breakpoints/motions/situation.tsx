// 文と動きの対応 (場面 → やりたいこと → 問い。ブロックの積み重ね 1 つで見せる)
// 0 「注文サポートは、ツールと指示と返品の規則を先に送ります。」ツール・指示・規則のブロックが上から出る。
// 1 「そのあとに、お客さまの質問が続きます。」質問のブロックが出る。
// 2 「返品の規則は、日に数回更新されます。」規則のブロックに「更新」の札。
// 3 「更新した直後も、指示までは読み込みたいと思います。」ツールと指示に緑の括弧「読み込み」。
// 4 「どこに区切りを置けばよいでしょうか。」括弧の下に疑問の印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Question, Stage, progress, useBeats } from "./lib/kit";
import { Bracket, boundary, Stack } from "./lib/stack";

const X0 = 760;

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats);
  const first = progress(at(0), 0, 0.5);
  return (
    <Stage>
      <Stack
        x0={X0}
        amounts={[first, first, first, progress(at(1), 0, 0.5)]}
        changed={progress(at(2), 0, 0.4)}
        focus={[0, 0, progress(at(2), 0, 0.4) * (1 - progress(at(3), 0, 0.3)), 0]}
      />
      <Bracket x0={X0} from={0} to={1} kind="read" amount={progress(at(3), 0.1, 0.45)} />
      <Question x={X0 - 70} y={boundary(1)} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
