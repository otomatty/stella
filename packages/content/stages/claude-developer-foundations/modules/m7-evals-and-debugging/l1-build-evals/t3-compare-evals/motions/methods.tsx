// 文と動きの対応 (三つの札)
// (用語「採点」の文は共通処理が重ねて出す)
// 0 「採点の方法は、大きく三つあります。」三つの札の見出しが出る。
// 1 「一つ目は、コードによる採点です。」左の札の例が出て、ピンクの枠。
// 2 「速くて確かですが、細かな判断は苦手です。」左の札に ○ と ✕ の行。
// (用語「LLM による採点」の文は共通処理が重ねて出す)
// 3 「細かな判断ができ、数も増やせます。」中央の札の例と ○。
// 4 「ただし、先に信頼できるかを確かめます。」中央の札に「先に確かめる」。
// 5 「三つ目は、人による採点です。」右の札の例が出て、ピンクの枠。
// 6 「いちばん柔軟ですが、遅く、費用がかかります。」右の札に ○ と ✕ の行。
import type { ReactNode } from "react";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, colors, Frame, Mark, Panel, progress, Stage, useBeats } from "./lib/kit";

function Line({
  y,
  kind,
  text,
  amount,
}: {
  y: number;
  kind: "ok" | "ng" | "note";
  text: string;
  amount: number;
}) {
  return (
    <Appear x={0} y={y} amount={amount}>
      {kind === "note" ? (
        <circle cx={40} cy={0} r={12} fill={colors.accent} />
      ) : (
        <Mark x={40} y={0} kind={kind} size={18} />
      )}
      <text x={80} y={12} fontSize={34} fontWeight={600} fill={colors.ink}>
        {text}
      </text>
    </Appear>
  );
}

function Card({
  x,
  head,
  color,
  amount,
  children,
}: {
  x: number;
  head: string;
  color: string;
  amount: number;
  children: ReactNode;
}) {
  return (
    <Panel x={x} y={290} w={560} h={500} color={color} amount={amount}>
      <text x={40} y={84} fontSize={50} fontWeight={700} fill={color}>
        {head}
      </text>
      {children}
    </Panel>
  );
}

export default function Methods({ beats }: MotionProps) {
  const at = useBeats(beats, [2.8, 2.4, 4, 3.4, 3.4, 2.4, 4]);
  const a = (i: number) => progress(at(0), i * 0.4, 0.4);
  return (
    <Stage>
      <Card x={110} head="コードで採点" color={colors.input} amount={a(0)}>
        <g opacity={progress(at(1), 0, 0.4)}>
          <text x={40} y={190} fontSize={36} fill={colors.ink}>
            決まった規則で
          </text>
          <text x={40} y={250} fontSize={36} fill={colors.ink}>
            判定する
          </text>
        </g>
        <g transform="translate(0 330)">
          <Line y={0} kind="ok" text="速くて確か" amount={progress(at(2), 0, 0.4)} />
          <Line y={80} kind="ng" text="細かな判断は苦手" amount={progress(at(2), 1.2, 0.4)} />
        </g>
      </Card>
      <Card x={680} head="LLM で採点" color={colors.claude} amount={a(1)}>
        <g opacity={progress(at(3), 0, 0.4)}>
          <text x={40} y={190} fontSize={36} fill={colors.ink}>
            モデルが
          </text>
          <text x={40} y={250} fontSize={36} fill={colors.ink}>
            判定する
          </text>
        </g>
        <g transform="translate(0 330)">
          <Line y={0} kind="ok" text="細かな判断ができる" amount={progress(at(3), 1, 0.4)} />
          <Line y={80} kind="note" text="先に確かめる" amount={progress(at(4), 0.2, 0.4)} />
        </g>
      </Card>
      <Card x={1250} head="人が採点" color={colors.ink} amount={a(2)}>
        <g opacity={progress(at(5), 0, 0.4)}>
          <text x={40} y={190} fontSize={36} fill={colors.ink}>
            人が判定を付ける
          </text>
        </g>
        <g transform="translate(0 330)">
          <Line y={0} kind="ok" text="いちばん柔軟" amount={progress(at(6), 0, 0.4)} />
          <Line y={80} kind="ng" text="遅く、費用がかかる" amount={progress(at(6), 1.4, 0.4)} />
        </g>
      </Card>
      <Frame
        x={102}
        y={282}
        w={576}
        h={516}
        amount={progress(at(1), 0, 0.3) * (1 - progress(at(3), 0, 0.2))}
      />
      <Frame
        x={672}
        y={282}
        w={576}
        h={516}
        amount={progress(at(3), 0, 0.3) * (1 - progress(at(5), 0, 0.2))}
      />
      <Frame x={1242} y={282} w={576} h={516} amount={progress(at(5), 0, 0.3)} />
    </Stage>
  );
}
