// 文と動きの対応 (左に待つコード、右に時間の流れ。コードの枠は [24,360,976,~190])
// 0 「送ったバッチは、非同期に処理されます。」右に 19:30 の印と、紫の帯 (処理中) が出る。
// 1 「待つコードは、ended になるまで確かめ続けます。」コードの 1 行目を明るくし、ended に青の下線。
// 2 「全部の処理が終わると、ended になります。」帯の終わりに 20:10 の緑の印 (ended) が出る。
// 3 「結果は、全部終わるか、24 時間たつと受け取れます。」20:10 から 24 時間までに、緑の括りと「受け取れる」が出る。
// 4 「24 時間で終わらない分は、期限切れになります。」下の行に、橙の帯と、24 時間の橙の✕ (期限切れ) が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 上の帯 [1100,470,160,40] ～ [1260,470,560,40]、下の帯 [1100,720,720,40]
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { FAIL, GREEN_OK } from "./lib/colors";
import { Caption, colors, Cross } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  'while (batch.processing_status !== "ended") {',
  "  await sleep(60_000);",
  "  batch = await batches.retrieve(batch.id);",
  "}",
];
const X0 = 1100;
const XE = 1280;
const X24 = 1820;

export default function When({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.0, 3.6, 3.0, 4.2, 3.6]);
  const bar = progress(at(0), 0.3, 0.8);
  const ended = progress(at(2), 0, 0.4);
  const open = progress(at(3), 0, 0.6);
  const row2 = progress(at(4), 0, 0.5);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={380}
        width={976}
        fontSize={30}
        time={time}
        lit={[{ at: beats[1].start, lines: [0] }]}
        underlines={[{ line: 0, text: "ended", color: GREEN_OK, from: beats[1].start }]}
      />
      <Appear x={0} y={0} amount={progress(at(0), 0, 0.4)}>
        <Caption x={X0} y={420} size={34} mono anchor="middle">
          19:30
        </Caption>
        <circle cx={X0} cy={490} r={14} fill={colors.violet} />
      </Appear>
      <rect x={X0} y={474} width={(XE - X0) * bar} height={32} rx={8} fill={colors.violet} />
      <Appear x={XE} y={490} amount={ended}>
        <circle r={22} fill={GREEN_OK} />
        <Caption x={0} y={-50} size={34} mono>
          20:10
        </Caption>
        <Caption x={0} y={80} size={30} color={GREEN_OK}>
          ended
        </Caption>
      </Appear>
      <g opacity={open}>
        <rect
          x={XE}
          y={474}
          width={(X24 - XE) * open}
          height={32}
          rx={8}
          fill={GREEN_OK}
          opacity={0.35}
        />
        <Caption x={(XE + X24) / 2} y={580} size={32} color={GREEN_OK}>
          結果を受け取れる
        </Caption>
        <circle cx={X24} cy={490} r={14} fill={colors.muted} />
        <Caption x={X24} y={420} size={34}>
          24 時間
        </Caption>
      </g>
      <g opacity={row2}>
        <Caption x={X0} y={680} size={34} mono>
          19:30
        </Caption>
        <circle cx={X0} cy={730} r={14} fill={FAIL} />
        <rect x={X0} y={714} width={(X24 - X0) * row2} height={32} rx={8} fill={FAIL} />
        <Caption x={(X0 + X24) / 2} y={800} size={30} color={FAIL}>
          処理中のまま 24 時間
        </Caption>
      </g>
      <Cross x={X24 + 10} y={730} amount={progress(at(4), 0.8, 0.3)} size={22} />
    </Stage>
  );
}
