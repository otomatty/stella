// 文と動きの対応 (左にコード、右に図)
// 0 「SDK を使うと、error イベントの代わりに、エラーが返ります。」2 行目を明るくし、右に error の札から SDK への矢印。
// 1 「SDK はストリームを終わらせ、読み取りのコードにエラーを返します。」2 行目のまま、SDK からアプリへ矢印。
// 2 「アプリは、そのエラーを受け取って、type を確かめます。」3・4 行目を明るくし、アプリの箱に e.type。
// 3 「overloaded_error なら、API の混雑として扱います。」4 行目を明るくし、「API の混雑」の札。
// 4 「ストリームが始まったあとのエラーは、SDK が送り直しません。」SDK の箱に「自動の送り直しなし」と ✕。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Arrow,
  Chip,
  colors,
  Cross,
  EventCard,
  MONO,
  progress,
  Stage,
  useBeats,
  useTime,
} from "./lib/kit";

const CODE = [
  "try:",
  "    read_stream(stream)",
  "except anthropic.APIStatusError as e:",
  '    if e.type == "overloaded_error":',
  "        ...",
];

export default function Sdk({ beats }: MotionProps) {
  const at = useBeats(beats, [4.6, 4.8, 4.2, 4.0, 4.6]);
  const time = useTime();
  return (
    <Stage>
      <CodePane
        lines={CODE}
        x={24}
        y={330}
        width={1010}
        fontSize={34}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [2, 3] },
          { at: beats[3].start, lines: [3] },
        ]}
        underlines={[
          { line: 3, text: "overloaded_error", color: colors.error, from: beats[3].start },
        ]}
      />
      <EventCard
        x={1090}
        y={150}
        w={780}
        label="error"
        sub="overloaded_error"
        color={colors.error}
        amount={progress(at(0), 0.2, 0.4)}
        frame={progress(at(0), 0.5, 0.3) * (1 - progress(at(1), 0, 0.2))}
      />
      <Arrow
        from={{ x: 1480, y: 250 }}
        to={{ x: 1480, y: 330 }}
        color={colors.error}
        draw={progress(at(0), 0.8, 0.5)}
        width={5}
      />
      <Appear x={1090} y={340} amount={progress(at(0), 0.6, 0.4)}>
        <rect
          width={780}
          height={110}
          rx={20}
          fill="white"
          stroke={colors.assistant}
          strokeWidth={5}
        />
        <text
          x={390}
          y={72}
          textAnchor="middle"
          fontSize={40}
          fontWeight={700}
          fill={colors.assistant}
        >
          SDK
        </text>
      </Appear>
      <Arrow
        from={{ x: 1480, y: 460 }}
        to={{ x: 1480, y: 540 }}
        color={colors.assistant}
        draw={progress(at(1), 0.3, 0.5)}
        width={5}
      />
      <Chip
        x={1620}
        y={500}
        text="エラー"
        color={colors.assistant}
        amount={progress(at(1), 0.6, 0.4)}
        font={26}
      />
      <Appear x={1090} y={550} amount={progress(at(1), 0.2, 0.4)}>
        <rect width={780} height={130} rx={20} fill={colors.gray} />
        <text x={36} y={56} fontSize={34} fontWeight={700} fill={colors.ink}>
          アプリのコード
        </text>
        <text
          x={36}
          y={106}
          fontSize={32}
          fontWeight={700}
          fontFamily={MONO}
          fill={colors.assistant}
          opacity={progress(at(2), 0.3, 0.4)}
        >
          e.type
        </text>
      </Appear>
      <Chip
        x={1320}
        y={780}
        text="API の混雑"
        color={colors.error}
        solid
        amount={progress(at(3), 0.3, 0.4)}
      />
      <Chip
        x={1480}
        y={880}
        text="自動の送り直しなし"
        color={colors.ink}
        font={30}
        amount={progress(at(4), 0.2, 0.4)}
      />
      <Cross x={1700} y={395} size={22} amount={progress(at(4), 0.6, 0.3)} />
    </Stage>
  );
}
