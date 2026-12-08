// 文と動きの対応 (左にコード、右に図)
// 0 「まず、stream でストリーミングの受け取りを始めます。」1 行目を明るくし stream に紫の下線。右上にイベントの札が並ぶ。
// 1 「次に、finalMessage を await で待ちます。」2 行目を明るくし finalMessage に青の下線。点線の message の札が出る。
// (用語「finalMessage」の文は共通処理が重ねて出すので、この部品の beats には入らない。以降の番号は beats の添字)
// 2 「途中のイベントは、SDK が受け取って組み立てます。」SDK の箱が出て、札から箱へ矢印。
// 3 「書き終わると、まとめた応答が message に入ります。」message の札が実線になり、ファイルへ矢印。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Arrow, Chip, colors, MONO, progress, Stage, useBeats, useTime } from "./lib/kit";

const CODE = [
  "const stream = client.messages.stream(req);",
  "const message = await stream.finalMessage();",
];

export default function How({ beats }: MotionProps) {
  const at = useBeats(beats, [3.8, 3.4, 4.4, 4.4]);
  const time = useTime();
  const solid = progress(at(3), 0, 0.4);
  return (
    <Stage>
      <CodePane
        lines={CODE}
        x={24}
        y={400}
        width={1010}
        fontSize={33}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
        ]}
        underlines={[
          { line: 0, text: "stream", color: colors.assistant, nth: 2, from: beats[0].start },
          { line: 1, text: "finalMessage", color: colors.user, from: beats[1].start },
        ]}
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <Appear
          key={i}
          x={1090 + i * 156}
          y={170}
          amount={progress(at(0), 0.4 + i * 0.4, 0.35)}
          opacity={1 - 0.6 * progress(at(2), 1.0, 0.4)}
        >
          <rect width={136} height={60} rx={14} fill={colors.gray} />
          <rect width={10} height={60} rx={5} fill={colors.assistant} />
          <text
            x={75}
            y={39}
            textAnchor="middle"
            fontSize={21}
            fontWeight={700}
            fontFamily={MONO}
            fill={colors.assistant}
          >
            event
          </text>
        </Appear>
      ))}
      <Appear x={1090} y={330} amount={progress(at(2), 0.1, 0.4)}>
        <rect
          width={780}
          height={120}
          rx={20}
          fill="white"
          stroke={colors.assistant}
          strokeWidth={5}
        />
        <text
          x={390}
          y={76}
          textAnchor="middle"
          fontSize={40}
          fontWeight={700}
          fill={colors.assistant}
        >
          SDK がまとめる
        </text>
      </Appear>
      <Arrow
        from={{ x: 1480, y: 250 }}
        to={{ x: 1480, y: 320 }}
        color={colors.assistant}
        draw={progress(at(2), 0.6, 0.5)}
      />
      <Appear x={1090} y={560} amount={progress(at(1), 0.5, 0.4)}>
        <rect
          width={780}
          height={130}
          rx={20}
          fill={solid > 0.5 ? colors.gray : "white"}
          stroke={colors.user}
          strokeWidth={5}
          strokeDasharray={solid > 0.5 ? undefined : "12 8"}
        />
        <text x={36} y={80} fontSize={40} fontWeight={700} fontFamily={MONO} fill={colors.user}>
          message
        </text>
        <text x={744} y={80} textAnchor="end" fontSize={32} fontWeight={600} fill={colors.ink}>
          {solid > 0.5 ? "まとめた応答" : "待っています"}
        </text>
      </Appear>
      <Arrow
        from={{ x: 1480, y: 450 }}
        to={{ x: 1480, y: 550 }}
        color={colors.assistant}
        draw={progress(at(3), 0, 0.4)}
      />
      <Arrow
        from={{ x: 1480, y: 700 }}
        to={{ x: 1480, y: 790 }}
        color={colors.ink}
        draw={progress(at(3), 0.5, 0.5)}
      />
      <Chip
        x={1480}
        y={850}
        text="ファイルに保存"
        color={colors.ink}
        amount={progress(at(3), 0.8, 0.4)}
      />
    </Stage>
  );
}
