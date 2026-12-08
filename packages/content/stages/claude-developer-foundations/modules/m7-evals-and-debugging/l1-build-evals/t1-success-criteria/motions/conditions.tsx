// 文と動きの対応 (四つの札)
// 0 「よい基準には、四つの条件があります。」四つの札の見出しが出る。
// 1 「一つ目は、具体的であることです。」左上に例が出る。
// 2 「二つ目は、測れることです。」右上に例が出る。
// 3 「三つ目は、いまのモデルで達成できることです。」左下に例が出る。
// 4 「四つ目は、アプリの目的に合うことです。」右下に例が出る。
// 5 「安全性のような捉えにくいものも、数で表せます。」四つの札を薄くし、中央に札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Chip, colors, Frame, Panel, progress, Stage, useBeats } from "./lib/kit";

const cards = [
  { x: 110, y: 190, head: "具体的", example: "返品の期限を答える", color: colors.input },
  { x: 1010, y: 190, head: "測れる", example: "答えた返答の割合", color: colors.claude },
  { x: 110, y: 530, head: "届く", example: "98% 以上", color: colors.accent },
  { x: 1010, y: 530, head: "用途に合う", example: "返品の問い合わせ向け", color: colors.ink },
];

export default function Conditions({ beats }: MotionProps) {
  const at = useBeats(beats, [2.8, 2.8, 2.8, 3.2, 3.2, 3.6]);
  const fade = progress(at(5), 0, 0.4);
  return (
    <Stage>
      {cards.map((c, i) => {
        const shown = progress(at(i + 1), 0.1, 0.4);
        return (
          <g key={c.head} opacity={1 - fade * 0.8}>
            <Panel
              x={c.x}
              y={c.y}
              w={800}
              h={290}
              color={c.color}
              amount={progress(at(0), i * 0.3, 0.4)}
            >
              <text x={40} y={80} fontSize={48} fontWeight={700} fill={c.color}>
                {c.head}
              </text>
            </Panel>
            <Appear x={c.x + 40} y={c.y + 190} amount={shown}>
              <text fontSize={44} fontWeight={600} fill={colors.ink}>
                {c.example}
              </text>
            </Appear>
            <Frame
              x={c.x - 8}
              y={c.y - 8}
              w={816}
              h={306}
              amount={shown * (1 - progress(at(i + 2), 0, 0.2))}
            />
          </g>
        );
      })}
      <Chip
        x={960}
        y={500}
        text="10,000 回のうち 0.1% 未満"
        color={colors.accent}
        solid
        font={56}
        amount={fade}
      />
    </Stage>
  );
}
