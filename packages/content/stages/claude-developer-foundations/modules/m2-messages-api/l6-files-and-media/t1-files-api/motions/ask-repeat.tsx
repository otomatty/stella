// 文と動きの対応 (左に利用者、中央に問い合わせ、右に Claude と規約の PDF)
// 0 「注文サポートは、返品の規約の PDF を読んで、利用者の質問に答えます。」利用者と Claude が出て、右に規約の PDF。
// 1 「同じ規約についての質問が、何度も届きます。」青い問い合わせの札が 3 枚、Claude へ向かう矢印。
// 2 「いまは、質問のたびに、規約の PDF を一緒に送っています。」3 枚の札に PDF が付く。
// 3 「PDF は、1 回だけ送れば済むようにしたいと思います。」札の PDF が薄くなり、右の PDF をピンクの枠で囲む。
// 4 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Arrow,
  Art,
  colors,
  PdfSheet,
  Pill,
  progress,
  QuestionMark,
  Stage,
  useBeats,
} from "./lib/kit";
import customer from "../assets/art/customer.png";
import robot from "../assets/art/robot.png";

const ROWS = [320, 520, 720];
export default function AskRepeat({ beats }: MotionProps) {
  const at = useBeats(beats, [4.4, 3.0, 3.6, 3.6, 1.6]);
  return (
    <Stage>
      <Appear x={0} y={0} amount={progress(at(0), 0, 0.5)}>
        <Art src={customer} x={10} y={280} size={640} />
      </Appear>
      <Appear x={0} y={0} amount={progress(at(0), 0.3, 0.5)}>
        <Art src={robot} x={1060} y={250} size={560} />
        <text
          x={1340}
          y={800}
          textAnchor="middle"
          fontSize={34}
          fontWeight={700}
          fill={colors.violet}
        >
          Claude
        </text>
      </Appear>
      <PdfSheet
        x={1700}
        y={500}
        scale={1.15}
        label="返品の規約"
        amount={progress(at(0), 1.8, 0.5)}
      />
      {ROWS.map((y, i) => (
        <g key={y}>
          <Pill
            x={640}
            y={y}
            text={`質問 ${i + 1}`}
            color={colors.blue}
            solid
            font={32}
            amount={progress(at(1), i * 0.5, 0.4)}
          />
          <Arrow
            from={{ x: 740, y }}
            to={{ x: 1010, y: 520 + (i - 1) * 60 }}
            color={colors.blue}
            draw={progress(at(1), 0.2 + i * 0.5, 0.5)}
            width={5}
          />
          <PdfSheet
            x={850}
            y={y - 6}
            scale={0.42}
            amount={progress(at(2), i * 0.6, 0.4)}
            opacity={1 - progress(at(3), 0, 0.5) * 0.75}
          />
        </g>
      ))}
      <g opacity={progress(at(3), 0.8, 0.4)}>
        <rect
          x={1595}
          y={375}
          width={210}
          height={250}
          rx={16}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
          strokeDasharray="10 8"
        />
      </g>
      <QuestionMark x={960} y={170} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
