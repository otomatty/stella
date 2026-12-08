// 文と動きの対応 (左にコード、右に図)
// 0 「届いた順に見せたいときは、text の処理を渡します。」1・2 行目を明るくし、上の札を囲む。
// 1 「結果だけが要るときは、finalMessage を待ちます。」3・4 行目を明るくし、下の札を囲む。
// 2 「どちらも、受け取りはストリーミングです。」全行を明るくし、2 枚の札の下に「どちらもストリーミング」の札。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Chip, colors, MONO, progress, Stage, useBeats, useTime } from "./lib/kit";

const CODE = [
  "// 届いた順に見せる",
  'stream.on("text", appendToScreen);',
  "// 結果だけを受け取る",
  "const message = await stream.finalMessage();",
];

function Card({
  y,
  title,
  code,
  amount,
  frame,
}: {
  y: number;
  title: string;
  code: string;
  amount: number;
  frame: number;
}) {
  return (
    <Appear x={1090} y={y} amount={amount}>
      <rect width={780} height={190} rx={20} fill={colors.gray} />
      <text x={36} y={74} fontSize={38} fontWeight={700} fill={colors.ink}>
        {title}
      </text>
      <text x={36} y={140} fontSize={36} fontWeight={700} fontFamily={MONO} fill={colors.assistant}>
        {code}
      </text>
      <rect
        x={-8}
        y={-8}
        width={796}
        height={206}
        rx={26}
        fill="none"
        stroke={colors.accent}
        strokeWidth={5}
        opacity={frame}
      />
    </Appear>
  );
}

export default function Choose({ beats }: MotionProps) {
  const at = useBeats(beats, [4.4, 4.0, 3.6]);
  const time = useTime();
  return (
    <Stage>
      <CodePane
        lines={CODE}
        x={24}
        y={360}
        width={1010}
        fontSize={32}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1] },
          { at: beats[1].start, lines: [2, 3] },
          { at: beats[2].start, lines: [0, 1, 2, 3] },
        ]}
      />
      <Card
        y={200}
        title="届いた順に見せたい"
        code={'on("text")'}
        amount={progress(at(0), 0, 0.4)}
        frame={progress(at(0), 0.4, 0.3) * (1 - progress(at(1), 0, 0.3))}
      />
      <Card
        y={470}
        title="結果だけが要る"
        code="finalMessage"
        amount={progress(at(1), 0, 0.4)}
        frame={progress(at(1), 0.4, 0.3) * (1 - progress(at(2), 0, 0.3))}
      />
      <Chip
        x={1480}
        y={780}
        text="どちらもストリーミング"
        color={colors.user}
        solid
        font={36}
        amount={progress(at(2), 0.3, 0.4)}
      />
    </Stage>
  );
}
