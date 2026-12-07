// 文と動きの対応 (上に夜の分類、下にお客様の画面。右の送り方の札)
// 0 「待てる処理は、バッチで送って半額にします。」上の行 (夜の分類 → バッチ) が出て、緑の○が付く。
// 1 「お客様が待つ返事は、バッチに回せません。」下の行 (お客様の画面 → バッチ) が出て、赤の✕が付く。
// 2 「結果が出るまで、時間がかかることがあるからです。」時計と「24 時間」の札が出る。
// 3 「費用と待ち時間を比べて、送り方を選びます。」2 行がピンクの枠で囲まれる。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 上の行 [300,250,1320,200]、下の行 [300,530,1320,200]、時計 [1500,560,160,160]
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Caption, Check, colors, Cross, Pill } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

function Row({
  y,
  label,
  amount,
  children,
  frame = 0,
}: {
  y: number;
  label: string;
  amount: number;
  children: React.ReactNode;
  frame?: number;
}) {
  return (
    <Appear x={960} y={y} amount={amount}>
      <rect x={-660} y={-100} width={1320} height={200} rx={20} fill={colors.gray} />
      <Caption x={-380} y={14} size={40}>
        {label}
      </Caption>
      {children}
      <rect
        x={-672}
        y={-112}
        width={1344}
        height={224}
        rx={26}
        fill="none"
        stroke={colors.accent}
        strokeWidth={5}
        opacity={frame}
      />
    </Appear>
  );
}

export default function Choose({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 3.0, 3.6, 3.2]);
  const frame = progress(at(3), 0, 0.4);
  return (
    <Stage>
      <Row y={340} label="夜の分類" amount={progress(at(0), 0, 0.5)} frame={frame}>
        <Arrow x1={-180} x2={60} y={0} color={colors.violet} />
        <Pill x={250} y={0} text="バッチ" font={38} fill={colors.violet} color="white" />
        <Check x={520} y={0} amount={progress(at(0), 1.2, 0.3)} />
      </Row>
      <Row y={620} label="お客様の画面" amount={progress(at(1), 0, 0.5)} frame={frame}>
        <Arrow x1={-180} x2={60} y={0} color={colors.violet} />
        <Pill x={250} y={0} text="バッチ" font={38} fill={colors.violet} color="white" />
        <Cross x={520} y={0} amount={progress(at(1), 1.2, 0.3)} size={22} />
      </Row>
      <Appear x={960} y={820} amount={progress(at(2), 0, 0.5)}>
        <circle cx={-90} r={44} fill="none" stroke={colors.muted} strokeWidth={7} />
        <path
          d="M -90 -24 V 0 L -72 12"
          fill="none"
          stroke={colors.muted}
          strokeWidth={7}
          strokeLinecap="round"
        />
        <Pill x={90} y={0} text="24 時間" font={38} fill={colors.violet} color="white" />
      </Appear>
    </Stage>
  );
}
