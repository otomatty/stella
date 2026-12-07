import { Appear, Arrow, colors, Question } from "./kit";
import { Block, Terminal } from "./parts";

export const ITEMS = [
  { id: "A", lines: ["Streamable HTTP にして、", "3 台が同じ URL へつなぐ"] },
  { id: "B", lines: ["stdio にして、各端末が", "サーバーを別々に起動する"] },
  { id: "C", lines: ["stdio にして、開発端末の", "子プロセスを 3 台で使う"] },
];

/** 問題と答えで共通の左半分。 */
export function Scenario({
  terminals,
  server,
  arrows,
  question,
  focus = 0,
}: {
  terminals: number;
  server: number;
  arrows: number;
  question: number;
  focus?: number;
}) {
  return (
    <g>
      <Question text="どのつなぎ方が合いますか？" amount={question} />
      {[300, 430, 560].map((y, i) => (
        <g key={y}>
          <Terminal
            x={120}
            y={y}
            w={280}
            label="窓口の端末"
            amount={i === 0 ? terminals : terminals}
          />
          <Arrow
            from={{ x: 420, y: y + 45 }}
            to={{ x: 640, y: 495 + (i - 1) * 20 }}
            color={colors.gray}
            amount={arrows}
          />
        </g>
      ))}
      <Appear x={0} y={0} amount={server}>
        <text x={830} y={420} textAnchor="middle" fontSize={30} fill={colors.ink}>
          離れた場所
        </text>
      </Appear>
      <Block
        x={660}
        y={440}
        w={340}
        h={110}
        fill={colors.ink}
        text="注文照会サーバー"
        amount={server}
        font={30}
        focus={focus}
      />
    </g>
  );
}
