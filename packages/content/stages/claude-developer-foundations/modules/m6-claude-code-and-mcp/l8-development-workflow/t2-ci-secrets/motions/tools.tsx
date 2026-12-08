// 文と動きの対応 (組み立てる。左にコード 8 行、右に図。前の場面と同じ 3 行に 5 行を足す)
// 0 「次に、prompt で、依頼の文を渡します。」4 行目を明るくする。右上に依頼の札「reports/stock.md を要約して」。
// 1 「起動時の指定は、claude_args に並べます。」5 行目を明るくする。下に破線の枠と「claude_args」の札。
// 2 「モデルは、完全なモデル ID で固定します。」6 行目を明るくする。枠の中にモデルの札 claude-opus-5-5。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { ToolsCode, ToolsFigure } from "./lib/tools-view";
import { progress, Stage, useBeats, useTime } from "./lib/shared";

export default function Tools({ beats }: MotionProps) {
  const time = useTime();
  const at = useBeats(beats, [2, 2.4, 2.4]);
  return (
    <Stage>
      <ToolsCode
        count={6}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3] },
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [5] },
        ]}
        underlines={[]}
      />
      <ToolsFigure
        prompt={progress(at(0), 0, 0.5)}
        frame={progress(at(1), 0, 0.5)}
        model={progress(at(2), 0, 0.4)}
        deny={0}
        allow={0}
        end={0}
      />
    </Stage>
  );
}
