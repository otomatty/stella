// 文と動きの対応 (左にコード、右に時間の棒)。用語「並列化」の文は共通処理が重ねて出すので、beats には入らない。
// 0 「2 つを、Promise.all に並べて渡します。」1〜4 行目。青・紫の棒が出る。
// 1 「どちらも、同時に始まります。」2〜3 行目。2 本の棒が同じ位置から伸びる。
// 2 「全体は、長いほうの 4 秒で済みます。」1 行目。「全体で 4 秒」。
// 3 「結果は、両方がそろってから使います。」1 行目の answer・screen に青・紫の下線。
// (用語「並列化」の文)
// 4 「独立した仕事を別々に呼ぶ分け方は、分割です。」1〜4 行目。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Bars, Total } from "./lib/bars";
import { code } from "./lib/code-lines";
import { C, Diagram } from "./lib/diagram";
import { progress } from "./lib/shared";

export default function Together({ beats }: MotionProps) {
  return (
    <Diagram
      beats={beats}
      seconds={[2.6, 2.4, 2.6, 2.6, 3.0]}
      code={{
        lines: code.together,
        lit: [[0, 1, 2, 3], [1, 2], [0], [0], [0, 1, 2, 3]],
        underlines: [
          { line: 0, text: "Promise.all", color: C.accent, b: 0, end: 1 },
          { line: 0, text: "answer", color: C.blue, b: 3 },
          { line: 0, text: "screen", color: C.violet, b: 3 },
        ],
        y: 420,
      }}
      front={({ at }) => (
        <>
          <Bars show={progress(at(0), 0.3, 0.5)} />
          <Total seconds={4} amount={progress(at(2), 0.2, 0.4)} />
        </>
      )}
    />
  );
}
