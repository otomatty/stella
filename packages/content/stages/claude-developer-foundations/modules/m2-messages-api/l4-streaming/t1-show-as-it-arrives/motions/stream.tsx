// 文と動きの対応 (左にコード、右に図)
// 0 「stream は、応答を少しずつ受け取る呼び出しです。」2 行目を明るくし stream に紫の下線。右に Claude の枠と画面。
// 1 「文字が届くたびに、渡した処理が呼ばれます。」3 行目を明るくし、枠に最初の欠片が出て画面へ矢印。
// 2 「appendToScreen が、届いた文字を画面に足します。」appendToScreen に青の下線。画面に最初の欠片の文字が出る。
// 3 「次の文字が届けば、続けて足されます。」2 つめの欠片が出て、画面の文字が増える。
// 4 「書き終わる前から、利用者は読み始められます。」残りの欠片が順に出て、画面の文字が最後まで出る。
// (用語「ストリーミング」の文は共通処理が重ねて出すので、この部品の beats には入らない)
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Arrow,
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
const CODE = [
  "client.messages",
  "  .stream(req)",
  '  .on("text", (text) => appendToScreen(text));',
];

export default function Stream({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.4, 4.0, 3.0, 5.0]);
  const time = useTime();
  const sizes = [
    progress(at(2), 0.5, 0.5) * 3,
    progress(at(3), 0.8, 0.5) * 4 + 3,
    progress(at(4), 0.4, 3.4) * 21 + 7,
  ];
  const n = at(4) > 0 ? sizes[2] : at(3) > 0 ? sizes[1] : sizes[0];
  return (
    <Stage>
      <CodePane
        lines={CODE}
        x={24}
        y={380}
        width={1010}
        fontSize={32}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[4].start, lines: [0, 1, 2] },
        ]}
        underlines={[
          { line: 1, text: "stream", color: colors.assistant, from: beats[0].start },
          { line: 2, text: "appendToScreen", color: colors.user, from: beats[2].start },
        ]}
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
      <Piece
        x={SPOTS[0][0]}
        y={SPOTS[0][1]}
        text={PIECES[0]}
        font={28}
        color={colors.assistant}
        amount={progress(at(1), 0.6, 0.4)}
      />
      <Piece
        x={SPOTS[1][0]}
        y={SPOTS[1][1]}
        text={PIECES[1]}
        font={28}
        color={colors.assistant}
        amount={progress(at(3), 0.2, 0.4)}
      />
      {[2, 3, 4].map((i) => (
        <Piece
          key={PIECES[i]}
          x={SPOTS[i][0]}
          y={SPOTS[i][1]}
          text={PIECES[i]}
          font={28}
          color={colors.assistant}
          amount={progress(at(4), 0.2 + (i - 2) * 1.2, 0.4)}
        />
      ))}
      <Arrow
        from={{ x: 1480, y: 440 }}
        to={{ x: 1480, y: 530 }}
        color={colors.accent}
        draw={progress(at(1), 1.0, 0.5)}
      />
      <Screen x={1090} y={540} h={340} amount={progress(at(0), 0.6, 0.4)} lines={typed(n)} />
    </Stage>
  );
}
