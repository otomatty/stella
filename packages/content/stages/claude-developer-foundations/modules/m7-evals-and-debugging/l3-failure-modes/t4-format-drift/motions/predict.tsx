// 文と動きの対応 (当てる。上にコード、下に応答 3 つ。最後の文の term は部品の beats に入らない)
// 0 「集計処理は、この 2 行で、応答を読みます。」コードの枠。
// 1 「同じ依頼に、三つの応答が返りました。」応答 A・B・C の札。
// 2 「どれが読み取れるか、予想してください。」疑問の印 3 つ (考える時間)。
// 3 「A は、項目名がそのままなので、読み取れます。」A に緑の丸と「読める」。
// 4 「B は、項目名が違うので、status が取れません。」B に ✕ と「status がない」。
// 5 「C は、前置きがあるので、JSON として読めません。」C に ✕ と「JSON ではない」。
// 6 (term) 「この教材では、…フォーマットのドリフトと呼びます。」
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Box,
  CodePane,
  Cross,
  colors,
  Pill,
  progress,
  Question,
  Ring,
  Stage,
  useBeats,
  useSeconds,
} from "./lib/kit";

const rows = [
  { y: 400, text: '{"deliveryId":"D-204","status":"shipped"}' },
  { y: 530, text: '{"id":"D-204","state":"shipped"}' },
  { y: 660, text: '確認しました。{"deliveryId":"D-204"}' },
];

export default function Predict({ beats }: MotionProps) {
  const at = useBeats(beats);
  const time = useSeconds();
  const ask = progress(at(2), 0, 0.4) * (1 - progress(at(3), 0, 0.3));
  return (
    <Stage>
      <CodePane
        lines={["const row = JSON.parse(text);", "count[row.status] += 1;"]}
        x={60}
        y={150}
        width={1000}
        fontSize={36}
        time={time}
        lit={[{ at: beats[0].start, lines: [0, 1] }]}
      />
      {rows.map((row, i) => (
        <Box
          key={row.text}
          x={60}
          y={row.y}
          w={1000}
          h={100}
          lines={[row.text]}
          font={32}
          mono
          stroke={colors.blue}
          amount={progress(at(1), i * 0.4, 0.4)}
        />
      ))}
      {rows.map((row) => (
        <Question key={row.y} x={1150} y={row.y + 95} amount={ask} size={90} />
      ))}
      <Ring x={1150} y={450} amount={progress(at(3), 0, 0.3)} r={30} />
      <Pill
        x={1450}
        y={450}
        text="読める"
        fill={colors.green}
        font={34}
        amount={progress(at(3), 0.2, 0.4)}
      />
      <Cross x={1150} y={580} amount={progress(at(4), 0, 0.3)} size={28} />
      <Pill
        x={1500}
        y={580}
        text="status がない"
        fill={colors.red}
        font={34}
        amount={progress(at(4), 0.2, 0.4)}
      />
      <Cross x={1150} y={710} amount={progress(at(5), 0, 0.3)} size={28} />
      <Pill
        x={1500}
        y={710}
        text="JSON ではない"
        fill={colors.red}
        font={34}
        amount={progress(at(5), 0.2, 0.4)}
      />
    </Stage>
  );
}
