// 文と動きの対応 (四つの資格)
// 0 「Claude の認定試験には、役割ごとの資格があります。」資格の札が 3 枚並ぶ。
// 1 「Associate は、Claude を使う案件に関わる人全般が対象です。」1 枚目に対象の文が出る。
// 2 「Architect: Professional は、統合と評価を扱う上級です。」4 枚目に対象の文が出る。
// 3 「Architect: Foundations は、エージェントの設計者向けです。」3 枚目に対象の文が出る。
// 4 「では、アプリを作る人は、どの資格を受けるのでしょうか。」2 枚目の位置に空の札が出て、ピンクの枠で囲まれ、?が出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, colors, Lines, QuestionMark, Ring, Txt } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

const cards = [
  { name: "Associate", sub: "Foundations", role: ["Claude を使う", "案件に関わる", "人全般"] },
  { name: "Developer", sub: "Foundations", role: ["アプリを作る", "エンジニア"] },
  { name: "Architect", sub: "Foundations", role: ["エージェントの", "仕組みを", "設計する人"] },
  { name: "Architect", sub: "Professional", role: ["統合の設計や", "評価を扱う上級"] },
];
const XS = [270, 730, 1190, 1650];
// 札が役割の文を見せる文の番号。Developer は最後まで伏せる。
const REVEAL: Array<number | null> = [1, null, 3, 2];

export default function Four({ beats }: MotionProps) {
  const at = useBeats(beats, [3.8, 4.0, 4.4, 4.6, 4.2]);
  const asking = progress(at(4), 0, 0.4);
  return (
    <Stage>
      {cards.map((card, i) => {
        const show = REVEAL[i];
        const role = show === null ? 0 : progress(at(show), 0, 0.5);
        const intro = progress(at(0), 0.3 + i * 0.35, 0.5);
        const focus = 1 - asking * 0.65;
        if (i === 1)
          return (
            <Card
              key="unknown"
              x={XS[i]}
              y={520}
              w={420}
              h={560}
              amount={asking}
              color={colors.violet}
              dash
            />
          );
        return (
          <Card
            key={card.name + card.sub}
            x={XS[i]}
            y={520}
            w={420}
            h={560}
            amount={intro}
            opacity={Math.max(0.35, focus)}
            color={colors.gray}
          >
            <Txt y={-180} size={60} color={colors.violet}>
              {card.name}
            </Txt>
            <Txt y={-118} size={38} color={colors.mute}>
              {card.sub}
            </Txt>
            <rect x={-150} y={-84} width={300} height={4} rx={2} fill={colors.gray} />
            <g opacity={role}>
              <Lines lines={card.role} y={70} size={42} />
            </g>
          </Card>
        );
      })}
      <Ring x={XS[1]} y={520} w={420} h={560} amount={asking} />
      <QuestionMark x={XS[1]} y={600} amount={asking} />
    </Stage>
  );
}
