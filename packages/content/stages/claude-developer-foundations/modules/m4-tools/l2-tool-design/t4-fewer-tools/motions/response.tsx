// 文と動きの対応 (左にコード、右にコンテキストの棒)
// 0 「ツールが返す値も、Claude が読む入力の一部です。」全行を明るくし、右に空の棒。
// (用語「コンテキスト」の文は共通処理が重ねる。以降は beats の添字)
// 1 「返す値が長いと、コンテキストを多く使います。」棒が赤く長く埋まる。
// 2 「次の判断に要るのは、注文番号と状況と到着日です。」2〜4 行目を明るくする。
// 3 「内部の管理番号や記録は、返さずに省きます。」5・6 行目を薄くし、棒が短くなって緑になる。
// 4 「意味の分かる値だけを返すと、扱いやすくなります。」2〜4 行目を明るくし、棒の上に緑の○。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Chip, Mark, Stage, colors, progress, useBeats, useTime } from "./lib/kit";

const code = [
  "{",
  '  "order_id": "A-1042",',
  '  "status": "shipped",',
  '  "arrives": "12/24",',
  '  "internal_ref": "7f3a9c01b2",',
  '  "audit_log": [ … ],',
  "}",
];
const W = 760;

export default function Response({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 3.2, 3.6, 3.4, 3.6]);
  const time = useTime();
  const full = progress(at(1), 0.2, 1.0);
  const trim = progress(at(3), 0.3, 0.9);
  const fill = (0.18 + 0.72 * full) * (1 - trim) + 0.32 * trim;
  const color = trim > 0.6 ? colors.ok : full > 0 ? colors.error : colors.assistant;
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={290}
        width={900}
        fontSize={32}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1, 2, 3, 4, 5] },
          { at: beats[2].start, lines: [1, 2, 3] },
          { at: beats[3].start, lines: [4, 5] },
          { at: beats[4].start, lines: [1, 2, 3] },
        ]}
      />
      <Appear x={1420} y={450} amount={progress(at(0), 0.3, 0.5)}>
        <text y={-70} textAnchor="middle" fontSize={40} fontWeight={700} fill={colors.ink}>
          コンテキスト
        </text>
        <rect
          x={-W / 2}
          y={-30}
          width={W}
          height={70}
          rx={16}
          fill="white"
          stroke={colors.gray}
          strokeWidth={6}
        />
        <rect x={-W / 2 + 6} y={-24} width={(W - 12) * fill} height={58} rx={12} fill={color} />
      </Appear>
      <Chip
        x={1420}
        y={620}
        text="ツールが返す値"
        color={color}
        font={30}
        amount={progress(at(0), 0.6, 0.4)}
      />
      <Mark x={1420} y={740} kind="ok" amount={progress(at(4), 0.3, 0.3)} />
    </Stage>
  );
}
