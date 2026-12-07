// 文と動きの対応 (左に記録のコード、右にトレースの図)
// 0 「コードでは、記録は assistant と user の発言の並びです。」全行が明るい。図はまだ出ない。
// (用語「トレース」の文は共通処理が重ねて出すので、この部品の beats には入らない。以降の番号は beats の添字)
// 1 「最初に、assistant の発言を読みます。」1 行目。右の 1 行目 (assistant) が出る。
// 2 「tool_use の id は、toolu_01 と toolu_02 です。」2〜3 行目。青と紫の札が出る。
// 3 「ツールは二つとも、成功しています。」2〜3 行目のまま。右の 2 行目 (ツール) が出て、チェックが付く。
// 4 「次に、user の発言を読みます。」4 行目。右の 3 行目 (user) が出る。
// 5 「tool_use_id が toolu_01 の結果が、一つだけです。」5 行目。toolu_01 の青い札が出る。
// 6 「toolu_02 の結果が、記録にありません。」5 行目のまま。紫の点線の空きが出て、ピンクの枠で囲む。
// 7 「そのため API は、400 を返しました。」4〜6 行目。4 行目 (API) に赤い 400。枠は外す。
import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { PANE, request } from "./lib/code-lines";
import { colors } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";
import { TraceFigure } from "./lib/trace";

export default function Read({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 2.4, 3.8, 2.6, 2.4, 3.6, 2.8, 2.6]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={request}
        {...PANE}
        time={time}
        lit={[
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [1, 2] },
          { at: beats[4].start, lines: [3] },
          { at: beats[5].start, lines: [4] },
          { at: beats[7].start, lines: [3, 4, 5] },
        ]}
        underlines={[
          { line: 1, text: "toolu_01", color: colors.a, from: beats[2].start },
          { line: 2, text: "toolu_02", color: colors.b, from: beats[2].start },
          { line: 4, text: "toolu_01", color: colors.a, from: beats[5].start },
        ]}
      />
      <TraceFigure
        row1={progress(at(1), 0, 0.4)}
        tags1={progress(at(2), 0.3, 0.4)}
        row2={progress(at(3), 0, 0.4)}
        ticks={progress(at(3), 0.5, 0.3)}
        row3={progress(at(4), 0, 0.4)}
        tagA3={progress(at(5), 0.3, 0.4)}
        slot={progress(at(6), 0, 0.4)}
        slotFrame={progress(at(6), 0.3, 0.3) * (1 - progress(at(7), 0, 0.3))}
        row4={progress(at(7), 0, 0.4)}
      />
    </Stage>
  );
}
