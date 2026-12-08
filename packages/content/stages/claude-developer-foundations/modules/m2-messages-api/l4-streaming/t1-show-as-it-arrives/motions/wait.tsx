// 文と動きの対応 (左にコード、右に図)
// 0 「いまのコードは、応答が全部できるのを待ってから、画面に出します。」1 行目を明るくし await に紫の下線。右に Claude の枠と画面が出る。
// 1 「応答は長いので、Claude は少しずつ書き進めます。」枠に欠片が順に並ぶ。
// 2 「その間、画面にはまだ何も出ません。」画面に「待ち」の札。
// 3 「書き終わると、全部がまとめて出ます。」2 行目を明るくし、画面に全文が出る。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  colors,
  Piece,
  progress,
  Screen,
  Stage,
  typed,
  useBeats,
  useTime,
} from "./lib/kit";

const SPOTS = [
  [1120, 270],
  [1260, 270],
  [1430, 270],
  [1120, 350],
  [1316, 350],
] as const;
const PIECES = ["返品の", "手順は、", "まず注文番号を", "確認して、", "申込書を出します。"];
const CODE = ["const message = await client.messages.create(req);", "showAnswer(message);"];

export default function Wait({ beats }: MotionProps) {
  const at = useBeats(beats, [4.4, 3.4, 2.4, 2.8]);
  const time = useTime();
  const all = progress(at(3), 0.3, 0.8);
  return (
    <Stage>
      <CodePane
        lines={CODE}
        x={24}
        y={400}
        width={1010}
        fontSize={30}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[3].start, lines: [1] },
        ]}
        underlines={[{ line: 0, text: "await", color: colors.assistant, from: beats[0].start }]}
      />
      <Appear x={1090} y={190} amount={progress(at(0), 0.4, 0.4)}>
        <rect
          width={780}
          height={240}
          rx={20}
          fill="white"
          stroke={colors.assistant}
          strokeWidth={5}
        />
        <text x={28} y={44} fontSize={26} fontWeight={600} fill={colors.assistant}>
          Claude が書いた文字
        </text>
      </Appear>
      {PIECES.map((p, i) => (
        <Piece
          key={p}
          x={SPOTS[i][0]}
          y={SPOTS[i][1]}
          text={p}
          font={28}
          color={colors.assistant}
          amount={progress(at(1), 0.2 + i * 0.5, 0.35)}
        />
      ))}
      <Screen
        x={1090}
        y={540}
        h={340}
        amount={progress(at(0), 0.6, 0.4)}
        lines={typed(28 * all)}
        note="待ち"
        noteColor={colors.accent}
        noteAmount={progress(at(2), 0, 0.4) * (1 - all)}
        frame={progress(at(2), 0.2, 0.3) * (1 - all)}
      />
    </Stage>
  );
}
