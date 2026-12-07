// 文と動きの対応 (左にバッチの中のリクエスト、右にバッチの結果のファイル)
// コードの枠は [24,300,976,~330]、1 行 54px
// 0 「ただし、バッチの中のリクエストには、stream: true を書けません。」3 行目を明るくし、stream に橙の下線。
// 1 「バッチの結果は、1 つのファイルでまとめて返るからです。」右に結果のファイルが出る。
// 2 「書くと、検証のエラーになります。」3 行目に赤の✕。右に「検証のエラー」の札が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// ファイル [1300,300,240,300]、札 [1160,700,520,90]

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import { RED } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Caption, colors, Cross, Pill } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = ["{", '  "params": {', '    "stream": true,', '    "messages": [ ... ]', "  }", "}"];

export default function NoStream({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.4, 3.0, 2.2]);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={330}
        width={976}
        fontSize={38}
        time={time}
        lit={[{ at: beats[0].start, lines: [2] }]}
        underlines={[{ line: 2, text: "stream", color: colors.amber, from: beats[0].start }]}
      />
      <Cross x={940} y={330 + 28 + 57 * 2 + 28} amount={progress(at(2), 0, 0.4)} size={22} />
      <Appear x={1420} y={470} amount={progress(at(1), 0, 0.5)}>
        <rect x={-110} y={-140} width={220} height={280} rx={16} fill={colors.gray} />
        <rect x={-70} y={-90} width={140} height={12} rx={6} fill={colors.violet} />
        <rect x={-70} y={-50} width={140} height={12} rx={6} fill={colors.faint} />
        <rect x={-70} y={-10} width={140} height={12} rx={6} fill={colors.faint} />
        <rect x={-70} y={30} width={140} height={12} rx={6} fill={colors.faint} />
        <Caption x={0} y={210} size={32}>
          1 つのファイル
        </Caption>
      </Appear>
      <Pill
        x={1420}
        y={790}
        text="検証のエラー"
        font={34}
        fill={RED}
        color="white"
        amount={progress(at(2), 0.3, 0.5)}
      />
    </Stage>
  );
}
