// 文と動きの対応 (外していく)
// 0 「次に、選択肢を 1 つずつ、条件に照らします。」条件の言葉 2 か所にピンクの枠。
// 1 「B は、結果が後から届く使い方なので、待っているお客さんには合いません。」B に枠、「結果は後で届く」の札と✕。
// 2 「C は、完成した返事を受け取ってから出すので、出始めるまで待たせます。」C に枠、「出始めが遅い」の札と✕。
// 3 「A は、届いた分から順に出せるので、条件に合います。」A に枠、「届いた分から出せる」の札と○。
// 4 「条件に合わない B と C を外すと、A が残ります。」B・C を薄くする。
//
// 主な矩形 [x, y, 幅, 高さ]: 問題文 [160,110,1600,270]、選択肢の行 [160,..,1600,140]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { ProblemCard, problemOptions, Rows } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function CrossOut({ beats }: MotionProps) {
  const at = useBeats(beats, [1.2, 2.6, 2.8, 2.4, 1.8]);
  const f0 = progress(at(0), 0, 0.3);
  const cond = f0 * (1 - progress(at(1), 0, 0.2));
  const off = (fromBeat: number) => progress(at(fromBeat), 0, 0.3);
  return (
    <Stage>
      <ProblemCard hl={[1, 1]} frame={[cond, cond]} tags={1} />
      <Rows
        items={problemOptions}
        y0={480}
        step={170}
        tagTexts={["届いた分から出せる", "結果は後で届く", "出始めが遅い"]}
        frame={[
          progress(at(3), 0, 0.3) * (1 - progress(at(4), 0, 0.2)),
          progress(at(1), 0, 0.3) * (1 - progress(at(2), 0, 0.2)),
          progress(at(2), 0, 0.3) * (1 - progress(at(3), 0, 0.2)),
        ]}
        tags={[progress(at(3), 0.5, 0.4), progress(at(1), 0.8, 0.4), progress(at(2), 0.8, 0.4)]}
        marks={[progress(at(3), 1.2, 0.3), progress(at(1), 1.2, 0.3), progress(at(2), 1.2, 0.3)]}
        dim={[0, off(4), off(4)]}
      />
    </Stage>
  );
}
