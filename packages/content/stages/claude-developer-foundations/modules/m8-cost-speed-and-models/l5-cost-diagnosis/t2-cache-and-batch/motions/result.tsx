// 文と動きの対応 (左に結果の usage、右にその表。2 件目が書き込みになっている)
// 0 「夜が明けて、結果の usage を見ます。」コードが全行明るく、右に表の枠。
// 1 「q-0001 は、手引きが読み込みになっています。」1〜4 行目を明るくし、表の 1 行目が出る。
// 2 「q-0002 は、同じ手引きなのに、書き込みです。」5〜8 行目を明るくし、2 行目が出てピンクの枠で囲む。
// 3 「全件に同じ手引きを入れても、読み込みにならない件があります。」コードは全行を明るくし、枠は残る。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, RESULT_CODE } from "./lib/parts";
import { RunsCard } from "./lib/runs";
import { progress, Stage, useBeats } from "./lib/shared";
import { useSeconds } from "./lib/time";

const RUNS = [
  { id: "q-0001", kind: "read" as const },
  { id: "q-0002", kind: "write" as const },
];

export default function Result({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  return (
    <Stage>
      <CodePane
        lines={RESULT_CODE}
        x={40}
        y={300}
        width={976}
        time={time}
        lit={[
          { at: beats[1].start, lines: [0, 1, 2, 3] },
          { at: beats[2].start, lines: [4, 5, 6, 7] },
          { at: beats[3].start, lines: [0, 1, 2, 3, 4, 5, 6, 7] },
        ]}
        underlines={[
          { line: 2, text: '"cache_read_input_tokens"', color: colors.cache, from: beats[1].start },
          {
            line: 6,
            text: '"cache_creation_input_tokens"',
            color: colors.cache,
            from: beats[2].start,
          },
        ]}
      />
      <RunsCard
        title="前の夜のバッチ"
        runs={RUNS}
        amount={progress(at(0), 0, 0.5)}
        rows={[progress(at(1), 0, 0.4), progress(at(2), 0, 0.4)]}
        focus={progress(at(2), 0.3, 0.4)}
        note="同じ手引き・同じ cache_control"
      />
    </Stage>
  );
}
