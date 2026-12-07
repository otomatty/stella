// 文と動きの対応 (左に受信したイベント、右に画面)
// 0 「もう一つ、接続が途中で切れる場合があります。」受信したイベント 4 行と画面が出て、「接続が切れる」の札。
// 1 「このときは、error イベントも届きません。」「error なし」の札に ✕。
// 2 「message_stop が届く前に、受信が終わっています。」コードの下に、点線の message_stop の枠が出る。
// 3 「記録には、「応答を受信し切れなかった」と残します。」右下に記録の札が出る。
// 4 「どちらの場合も、表示済みの本文に中断の印を付けます。」画面に「中断」の札。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Chip,
  colors,
  Cross,
  MONO,
  progress,
  Screen,
  Stage,
  useBeats,
  useTime,
} from "./lib/kit";

const RECEIVED = [
  "event: message_start",
  "event: content_block_start",
  "event: content_block_delta",
  "event: content_block_delta",
];

export default function Cut({ beats }: MotionProps) {
  const at = useBeats(beats, [3.8, 3.6, 4.4, 4.6, 4.8]);
  const time = useTime();
  return (
    <Stage>
      <CodePane
        lines={RECEIVED}
        x={24}
        y={230}
        width={780}
        fontSize={34}
        time={time}
        lit={[{ at: beats[0].start, lines: [0, 1, 2, 3] }]}
      />
      <Appear x={24} y={560} amount={progress(at(2), 0.3, 0.4)}>
        <rect
          width={780}
          height={84}
          rx={16}
          fill="white"
          stroke={colors.accent}
          strokeWidth={5}
          strokeDasharray="12 8"
        />
        <text x={28} y={54} fontSize={34} fontWeight={700} fontFamily={MONO} fill={colors.accent}>
          event: message_stop
        </text>
        <text x={752} y={54} textAnchor="end" fontSize={28} fontWeight={600} fill={colors.ink}>
          届いていない
        </text>
      </Appear>
      <Screen
        x={920}
        y={170}
        w={940}
        h={330}
        font={38}
        amount={progress(at(0), 0.2, 0.4)}
        lines={[
          { text: "返品の手順は、まず注文番号を", n: 99 },
          { text: "確認して、申", n: 99 },
        ]}
        note="中断"
        noteColor={colors.accent}
        noteAmount={progress(at(4), 0.3, 0.4)}
        frame={progress(at(4), 0.3, 0.3)}
      />
      <Chip
        x={1390}
        y={590}
        text="接続が切れる"
        color={colors.error}
        solid
        amount={progress(at(0), 0.8, 0.4)}
      />
      <Chip
        x={1190}
        y={700}
        text="error なし"
        color={colors.ink}
        amount={progress(at(1), 0.2, 0.4)}
      />
      <Cross x={1300} y={700} size={24} amount={progress(at(1), 0.6, 0.3)} />
      <Appear x={920} y={780} amount={progress(at(3), 0.3, 0.4)}>
        <rect width={940} height={96} rx={18} fill={colors.gray} />
        <text x={30} y={62} fontSize={36} fontWeight={600} fill={colors.ink}>
          記録: 応答を受信し切れなかった
        </text>
      </Appear>
    </Stage>
  );
}
