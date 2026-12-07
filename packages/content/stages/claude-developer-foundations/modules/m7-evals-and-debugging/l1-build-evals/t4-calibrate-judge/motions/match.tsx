// 文と動きの対応 (左にコード、右に表)
// (用語「校正用データ」の文は共通処理が重ねて出す。以降の番号は beats の添字)
// 0 「同じ回答の判定を、id で並べて照合します。」コード全体が明るくなり、右に表の見出しと id の列。
// 1 「R1 と R3 と R5 は、人も採点器も通しました。」該当の 3 行の 3 行目 (コード 1・3・5 行目) を明るくし、表に ○ が出る。
// (用語「誤合格」の文は共通処理が重ねて出す。番号は 2 → 4 に注意)
// 2 「R2 は、人は通して、採点器は落としました。」コード 2 行目、表の R2 の行に ○ と ✕ とピンクの枠。
// 3 「R4 は、人は落として、採点器は通しました。」コード 4 行目、表の R4 の行に ✕ と ○ とピンクの枠。
// 4 「通した件数は同じでも、通した回答は違いました。」R2・R4 の行を囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { human, judge, PANE, records } from "./lib/data";
import { colors, progress, Stage, Table, useBeats, useTime, type Cell } from "./lib/kit";

export default function Match({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.6, 3.6, 3.6, 3.6]);
  const time = useTime();
  const rows: Cell[][] = human.map((h, i) => {
    const group = i === 1 ? 2 : i === 3 ? 3 : 1;
    const delay = group === 1 ? 0.3 + (i === 0 ? 0 : i === 2 ? 0.4 : 0.8) : 0.3;
    const a = progress(at(group), delay, 0.3);
    return [
      { t: `R${i + 1}`, mono: true },
      { mark: h ? "ok" : "ng", a },
      { mark: judge[i] ? "ok" : "ng", a },
    ];
  });
  const f2 = progress(at(2), 0, 0.3) * (1 - progress(at(3), 0, 0.2));
  const f3 = progress(at(3), 0, 0.3);
  const f4 = progress(at(4), 0, 0.3);
  return (
    <Stage>
      <CodePane
        lines={records}
        {...PANE}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2, 3, 4] },
          { at: beats[1].start, lines: [0, 2, 4] },
          { at: beats[2].start, lines: [1] },
          { at: beats[3].start, lines: [3] },
          { at: beats[4].start, lines: [1, 3] },
        ]}
        underlines={[{ line: 0, text: '"id"', color: colors.soft, from: beats[0].start }]}
      />
      <Table
        x={1040}
        y={250}
        rowH={88}
        font={36}
        head={progress(at(0), 0.2, 0.3)}
        cols={[
          { w: 200, head: "id" },
          { w: 280, head: "人", align: "middle" },
          { w: 340, head: "採点器", align: "middle" },
        ]}
        rows={rows}
        rowAmounts={human.map((_, i) => progress(at(0), 0.4 + i * 0.15, 0.3))}
        frames={[
          { row: 1, amount: Math.max(f2, f4) },
          { row: 3, amount: Math.max(f3, f4) },
        ]}
      />
    </Stage>
  );
}
