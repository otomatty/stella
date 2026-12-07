// 文と動きの対応 (左にロボット、右に調査の記録)
// 0 「注文 O-42 の荷物の調査を、エージェントに任せました。」ロボットが出て、記録の 1 行目「依頼: O-42 の配送状況」が出る。
// 1 「配送業者までは分かりましたが、回数の上限で止まりました。」2 行目「分かったこと: 配送業者」と、赤い札「回数の上限で停止」が出る。
// 2 「配達拠点は、まだ確かめられていません。」3 行目「未確認: 配達拠点」が点線で出る。
// 3 「続きから、配達拠点の確認だけを頼みたいと思います。」3 行目をピンクの枠で囲む。
// 4 「どうすればよいでしょうか。」ピンクの「?」が出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Chip, QuestionMark, Robot } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const rows = [
  { y: 330, text: "依頼: O-42 の配送状況", dashed: false },
  { y: 450, text: "分かったこと: 配送業者", dashed: false },
  { y: 570, text: "未確認: 配達拠点", dashed: true },
];

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 4.2, 2.8, 3.8, 1.6]);
  const amounts = [progress(at(0), 0.6, 0.4), progress(at(1), 0, 0.4), progress(at(2), 0, 0.4)];
  return (
    <Stage>
      <Appear amount={progress(at(0), 0, 0.5)}>
        <Robot x={420} y={620} size={520} />
        <rect x={150} y={860} width={540} height={26} rx={13} fill={colors.gray} />
      </Appear>
      <Chip
        x={420}
        y={960}
        text="エージェント"
        color={colors.claude}
        solid
        font={30}
        amount={progress(at(0), 0.2, 0.4)}
      />
      <text
        x={1300}
        y={235}
        textAnchor="middle"
        fontSize={30}
        fontWeight={700}
        fill={colors.ink}
        opacity={progress(at(0), 0.4, 0.4)}
      >
        調査の記録
      </text>
      {rows.map((row, i) => (
        <Appear key={row.text} x={1300} y={row.y} amount={amounts[i]}>
          <rect
            x={-330}
            y={-48}
            width={660}
            height={96}
            rx={16}
            fill={row.dashed ? "white" : colors.gray}
            stroke={row.dashed ? colors.muted : "none"}
            strokeWidth={4}
            strokeDasharray="10 8"
          />
          <text y={11} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.ink}>
            {row.text}
          </text>
          {i === 2 ? (
            <rect
              x={-340}
              y={-58}
              width={680}
              height={116}
              rx={22}
              fill="none"
              stroke={colors.accent}
              strokeWidth={5}
              opacity={progress(at(3), 0, 0.3)}
            />
          ) : null}
        </Appear>
      ))}
      <Chip
        x={1300}
        y={700}
        text="回数の上限で停止"
        color="#E5342B"
        solid
        font={30}
        amount={progress(at(1), 0.8, 0.4)}
      />
      <QuestionMark x={1300} y={900} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
