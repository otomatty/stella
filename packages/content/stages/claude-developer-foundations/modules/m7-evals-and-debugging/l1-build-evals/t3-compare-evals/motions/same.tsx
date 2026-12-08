// 文と動きの対応 (一つの表)
// 0 「同じ六件の評価のセットで、前のプロンプトを採点します。」「前」の列に ○・✕ が出て、下に「4 / 6」。
// 1 「同じ六件で、直したプロンプトも採点します。」「後」の列が出て、下に「4 / 6」。
// 2 「合格率は、どちらも六件のうち四件で、同じです。」二つの「4 / 6」を囲む。
// 3 「ところが、R03 は、前は落ちて、後は通りました。」R03 の行を囲み、「直った」。
// 4 「R05 は、前は通って、後は落ちました。」R05 の行を囲み、「悪くなった」。
// 5 「合格率だけでは、悪くなったケースが見えません。」R05 の行を囲む。
// 6 「同じセットなら、ケースごとに前と後を比べられます。」R03・R05 の行を囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, Frame, progress, Stage, Table, useBeats, type Cell } from "./lib/kit";

const before = [true, true, false, false, true, true];
const after = [true, true, true, false, false, true];

export default function Same({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3, 3.2, 3.6, 3.2, 3.2, 3.6]);
  const rows: Cell[][] = before.map((b, i) => [
    { t: `R0${i + 1}`, mono: true },
    { mark: b ? "ok" : "ng", a: progress(at(0), 0.3 + i * 0.3, 0.3) },
    { mark: after[i] ? "ok" : "ng", a: progress(at(1), 0.3 + i * 0.3, 0.3) },
    i === 2
      ? { t: "直った", color: colors.ok, bold: true, a: progress(at(3), 0.3, 0.4) }
      : i === 4
        ? { t: "悪くなった", color: colors.ng, bold: true, a: progress(at(4), 0.3, 0.4) }
        : { t: "" },
  ]);
  const frame3 = progress(at(3), 0, 0.3) * (1 - progress(at(4), 0, 0.2));
  const frame4 = progress(at(4), 0, 0.3) * (1 - progress(at(6), 0, 0.2));
  const frame6 = progress(at(6), 0, 0.3);
  return (
    <Stage>
      <Table
        x={330}
        y={150}
        rowH={88}
        font={34}
        cols={[
          { w: 200, head: "id" },
          { w: 260, head: "前", align: "middle" },
          { w: 260, head: "後", align: "middle" },
          { w: 340, head: "変化" },
        ]}
        rows={rows}
        frames={[
          { row: 2, amount: Math.max(frame3, frame6) },
          { row: 4, amount: Math.max(frame4, progress(at(5), 0, 0.3), frame6) },
        ]}
      />
      <Chip
        x={655}
        y={870}
        text="4 / 6"
        color={colors.input}
        solid
        font={48}
        amount={progress(at(0), 2.2, 0.4)}
      />
      <Chip
        x={915}
        y={870}
        text="4 / 6"
        color={colors.input}
        solid
        font={48}
        amount={progress(at(1), 2.2, 0.4)}
      />
      <Frame
        x={560}
        y={810}
        w={470}
        h={120}
        amount={progress(at(2), 0, 0.3) * (1 - progress(at(3), 0, 0.2))}
      />
    </Stage>
  );
}
