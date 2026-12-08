// 文と動きの対応 (左にコード、右に夜の束・処理・結果の流れ)
// コードの枠は [24,360,976,~190]、1 行 45px
// (「夜の分類は、バッチで送ります。」は用語の文なので、beats に入らない。場面の頭から 2 行目を明るくし、batches.create に紫の下線)
// 0 「Message Batches API に、5,000 件を束ねて渡します。」requests に紫の下線。右に束が出る。
// 1 「結果は、処理が終わってから、まとめて届きます。」矢印と時計、結果のファイルが出る。
// 2 「そのかわり、料金は通常の半額です。」「半額」の紫の札が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 束 [1060,330,240,300]、時計 [1390,350,160,160]、結果 [1600,330,240,300]、札 [1330,700,320,90]

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Caption, colors, Pill, Ticket } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "// 夜の分類 5,000 件",
  "const batches = client.messages.batches;",
  "const batch = await batches.create({ requests });",
];

export default function Batch({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.2, 3.2, 2.4]);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={400}
        width={976}
        fontSize={30}
        time={time}
        lit={[{ at: 0, lines: [2] }]}
        underlines={[
          { line: 2, text: "batches.create", color: colors.violet, from: 0 },
          { line: 2, text: "requests", color: colors.violet, from: beats[0].start },
        ]}
      />
      <Appear x={1180} y={480} amount={progress(at(0), 0.3, 0.5)}>
        {[60, 0, -60].map((dy) => (
          <g key={dy} transform={`translate(0 ${dy})`}>
            <Ticket label="問い合わせ" color={colors.violet} width={240} height={80} font={26} />
          </g>
        ))}
        <Caption x={0} y={150} size={30}>
          5,000 件の束
        </Caption>
      </Appear>
      <Arrow x1={1320} x2={1400} y={480} amount={progress(at(1), 0, 0.4)} color={colors.violet} />
      <Appear x={1480} y={480} amount={progress(at(1), 0.2, 0.5)}>
        <circle r={62} fill="none" stroke={colors.muted} strokeWidth={8} />
        <path
          d="M 0 -34 V 0 L 26 16"
          fill="none"
          stroke={colors.muted}
          strokeWidth={8}
          strokeLinecap="round"
        />
        <Caption x={0} y={150} size={30}>
          夜に処理
        </Caption>
      </Appear>
      <Arrow x1={1560} x2={1640} y={480} amount={progress(at(1), 0.6, 0.4)} color={colors.violet} />
      <Appear x={1760} y={480} amount={progress(at(1), 0.8, 0.5)}>
        <rect x={-80} y={-100} width={160} height={200} rx={14} fill={colors.gray} />
        <rect x={-50} y={-60} width={100} height={10} rx={5} fill={colors.violet} />
        <rect x={-50} y={-30} width={100} height={10} rx={5} fill={colors.faint} />
        <rect x={-50} y={0} width={100} height={10} rx={5} fill={colors.faint} />
        <Caption x={0} y={150} size={30}>
          まとめた結果
        </Caption>
      </Appear>
      <Pill
        x={1480}
        y={750}
        text="料金は半額"
        font={36}
        fill={colors.violet}
        color="white"
        amount={progress(at(2), 0, 0.5)}
      />
    </Stage>
  );
}
