// 文と動きの対応 (比べる。左が 529、右が 200 の記録)
// 0 「記録を二つ並べます。」左右の札が出る。
// 1 「左は、HTTP ステータスが 529 です。」左の HTTP の行を囲む。
// 2 「これは、リクエストの失敗です。」左の下に「リクエストの失敗」の札。
// 3 「右は、HTTP ステータスが 200 です。」右の HTTP の行を囲む。
// 4 「通信は成功しています。」右の HTTP の行の横に緑の印。
// 5 「それでも、stop_reason が refusal です。」右の stop_reason の行を囲む。
// 6 「これは、成功した応答の中身の失敗です。」右の下に「応答の中身の失敗」の札。
// 7 「5xx の警報は、右の記録では鳴りません。」右の札に「5xx の警報 なし」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, colors, Pill, progress, Record, Ring, Stage, useBeats } from "./lib/kit";

export default function TwoRecords({ beats }: MotionProps) {
  const at = useBeats(beats);
  const pulse = (a: number, b: number) => progress(at(a), 0.2, 0.3) * (1 - progress(at(b), 0, 0.3));
  return (
    <Stage>
      <Record
        x={100}
        y={230}
        w={800}
        title="記録 A"
        font={40}
        amount={progress(at(0), 0, 0.5)}
        rows={[
          { text: "HTTP 529", color: colors.blue, focus: pulse(1, 2) },
          { text: "type: overloaded_error", color: colors.ink },
          { text: "message: …", color: colors.gray },
        ]}
      />
      <Record
        x={1020}
        y={230}
        w={800}
        title="記録 B"
        font={40}
        amount={progress(at(0), 0.2, 0.5)}
        rows={[
          { text: "HTTP 200", color: colors.blue, focus: pulse(3, 4) },
          { text: 'stop_reason: "refusal"', color: colors.violet, focus: pulse(5, 6) },
          { text: '"content": []', color: colors.violet },
        ]}
      />
      <Appear x={1770} y={346} amount={progress(at(4), 0, 0.4)}>
        <Ring x={0} y={0} amount={1} />
      </Appear>
      <Pill
        x={500}
        y={720}
        text="リクエストの失敗"
        fill={colors.blue}
        font={40}
        amount={progress(at(2), 0, 0.4)}
      />
      <Pill
        x={1420}
        y={720}
        text="応答の中身の失敗"
        fill={colors.violet}
        font={40}
        amount={progress(at(6), 0, 0.4)}
      />
      <Pill
        x={1420}
        y={860}
        text="5xx の警報 なし"
        fill={colors.gray}
        color={colors.ink}
        font={30}
        mono
        amount={progress(at(7), 0, 0.4)}
        focus={progress(at(7), 0.2, 0.3)}
      />
    </Stage>
  );
}
