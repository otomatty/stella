// 文と動きの対応 (左にリクエストのコード、右にお客様の画面)
// コードの枠は [24,330,976,~232]、1 行 54px
// 0 「画面で待つお客様には、ストリーミングで送ります。」右にお客様の画面 (空) が出る。
// 1 「リクエストに、stream: true を書きます。」2 行目を明るくし、stream に青の下線。
// 2 「返事は、できた分から順に、画面へ届きます。」画面に文の断片が 3 つ順に出る。
// 3 「お客様は、全部できる前に読み始められます。」画面の枠がピンクになる。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 画面 [1180,230,600,640]

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Caption, colors } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = ["{", '  "stream": true,', '  "messages": [ ... ]', "}"];
const pieces = ["返品は、", "注文履歴の画面から、", "8日以内に申し込めます。"];

export default function Stream({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.8, 2.2, 3.0, 2.8]);
  const frame = progress(at(3), 0, 0.4);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={380}
        width={976}
        fontSize={40}
        time={time}
        lit={[{ at: beats[1].start, lines: [1] }]}
        underlines={[{ line: 1, text: "stream", color: colors.blue, from: beats[1].start }]}
      />
      <Appear x={1480} y={550} amount={progress(at(0), 0, 0.5)}>
        <rect x={-300} y={-320} width={600} height={640} rx={44} fill="#1A1A1E" />
        <rect x={-284} y={-304} width={568} height={608} rx={32} fill="white" />
        <Caption x={0} y={-240} size={28} color={colors.muted}>
          注文サポート
        </Caption>
        {pieces.map((piece, i) => (
          <g key={piece} opacity={progress(at(2), 0.2 + i * 0.8, 0.4)}>
            <rect x={-250} y={-170 + i * 120} width={500} height={92} rx={16} fill={colors.blue} />
            <Caption x={0} y={-170 + i * 120 + 58} size={30} color="white">
              {piece}
            </Caption>
          </g>
        ))}
        <rect
          x={-312}
          y={-332}
          width={624}
          height={664}
          rx={52}
          fill="none"
          stroke={colors.accent}
          strokeWidth={6}
          opacity={frame}
        />
      </Appear>
    </Stage>
  );
}
