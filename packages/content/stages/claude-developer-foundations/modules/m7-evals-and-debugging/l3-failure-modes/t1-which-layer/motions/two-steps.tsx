// 文と動きの対応 (二段階で調べる。最後の文の term は部品の beats に入らない)
// 0 「調べる順は、二段階です。」左に「HTTP ステータス」と「応答の中身」の札が縦に出る。
// 1 「まず、HTTP ステータスを見ます。」上の札を囲む。
// 2 「4xx や 5xx なら、エラーの情報を調べます。」右に札「4xx・5xx → エラーの情報」。
// 3 「200 なら、成功した応答の中身を見ます。」下へ矢印。右に札「200 → 応答の中身」。
// 4 「止まった理由も記録しておけば、途切れや拒否を見つけられます。」下の札の右に max_tokens・refusal の札。
// 5 「end_turn でも、中身は資料と照らして確かめます。」end_turn の札と「資料と照らす」。
// 6 (term) 「失敗がどう現れるかの種類を、障害モードと呼びます。」
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Box, colors, Pill, progress, Stage, useBeats } from "./lib/kit";

export default function TwoSteps({ beats }: MotionProps) {
  const at = useBeats(beats);
  const first = progress(at(1), 0.2, 0.3) * (1 - progress(at(3), 0, 0.3));
  const second = progress(at(3), 0.3, 0.3) * (1 - progress(at(4), 0, 0.3));
  return (
    <Stage>
      <Box
        x={90}
        y={190}
        w={520}
        h={150}
        lines={["1 HTTP ステータス"]}
        font={36}
        stroke={colors.blue}
        color={colors.blue}
        amount={progress(at(0), 0, 0.5)}
        focus={first}
      />
      <Box
        x={90}
        y={560}
        w={520}
        h={150}
        lines={["2 応答の中身"]}
        font={36}
        stroke={colors.violet}
        color={colors.violet}
        amount={progress(at(0), 0.3, 0.5)}
        focus={second}
      />
      <Arrow
        x1={350}
        y1={350}
        x2={350}
        y2={550}
        color={colors.ink}
        amount={progress(at(3), 0, 0.5)}
      />
      <Box
        x={760}
        y={190}
        w={1080}
        h={150}
        lines={["4xx・5xx は、エラーの情報を調べる"]}
        font={36}
        stroke={colors.blue}
        amount={progress(at(2), 0, 0.5)}
      />
      <Box
        x={760}
        y={380}
        w={1080}
        h={110}
        lines={["200 は、応答の中身へ進む"]}
        font={34}
        stroke={colors.blue}
        amount={progress(at(3), 0.2, 0.5)}
      />
      <Pill
        x={900}
        y={635}
        text="max_tokens"
        fill={colors.violet}
        font={32}
        mono
        amount={progress(at(4), 0, 0.4)}
      />
      <Pill
        x={1180}
        y={635}
        text="refusal"
        fill={colors.violet}
        font={32}
        mono
        amount={progress(at(4), 0.4, 0.4)}
      />
      <Pill
        x={1450}
        y={635}
        text="end_turn"
        fill={colors.violet}
        font={32}
        mono
        amount={progress(at(5), 0, 0.4)}
      />
      <Box
        x={1210}
        y={730}
        w={600}
        h={110}
        lines={["end_turn でも、資料と照らす"]}
        font={32}
        stroke={colors.violet}
        amount={progress(at(5), 0.4, 0.5)}
        focus={progress(at(5), 0.7, 0.3)}
      />
    </Stage>
  );
}
