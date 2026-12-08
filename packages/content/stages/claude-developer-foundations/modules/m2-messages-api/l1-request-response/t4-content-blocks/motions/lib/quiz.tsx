import { appear, BlockCard, blue, ContentFrame, gray, ink, red, StaffScreen } from "./parts";

const GREEN = "#16A34A";
// 問題の絵 (左): コード 1 行の下に、thinking → text の 2 つのブロック、その下に画面。
const geoms = [
  { x: 60, y: 440, w: 900, h: 90, font: 32 },
  { x: 60, y: 550, w: 900, h: 90, font: 32 },
];

export const CODE_LINE = "const text = response.content[0].text;";

export function QuizLeft({
  cards = 1,
  ringText = 0,
  fine = 0,
}: {
  cards?: number;
  ringText?: number;
  fine?: number;
}) {
  return (
    <g>
      <ContentFrame x={40} w={940} y0={420} y1={660} show={cards} />
      <BlockCard index={0} geom={geoms[0]} show={cards} />
      <BlockCard index={1} geom={geoms[1]} show={cards} ring={ringText} />
      <StaffScreen
        x={40}
        y={700}
        w={940}
        h={250}
        cross={1 - fine}
        lines={[{ text: "期限は金曜です。", show: fine, color: blue }]}
      />
    </g>
  );
}

const choices = [
  { id: "A", lines: ["type が text のブロックを選び、", "その text を使う"] },
  { id: "B", lines: ["位置を 1 つずらして、", "content[1] を読む"] },
  { id: "C", lines: ["content 全体を、", "そのまま文字にして出す"] },
];

export function Choices({
  amounts = [1, 1, 1],
  answer = 0,
  reject = [0, 0, 0],
}: {
  amounts?: readonly number[];
  answer?: number;
  reject?: readonly number[];
}) {
  return (
    <g>
      {choices.map((c, i) => (
        <g
          key={c.id}
          opacity={amounts[i] * (i === 0 ? 1 : 1 - Math.max(...[reject[i]]) * 0.5)}
          transform={appear(1480, 320 + i * 230, amounts[i])}
        >
          <rect x={1100} y={230 + i * 230} width={760} height={180} rx={20} fill={gray} />
          <circle cx={1152} cy={320 + i * 230} r={28} fill="#8330C7" />
          <text
            x={1152}
            y={331 + i * 230}
            textAnchor="middle"
            fontSize={34}
            fontWeight={600}
            fill="#FFFFFF"
          >
            {c.id}
          </text>
          {c.lines.map((l, r) => (
            <text key={l} x={1204} y={310 + i * 230 + r * 46} fontSize={31} fill={ink}>
              {l}
            </text>
          ))}
          {i === 0 ? (
            <circle
              cx={1816}
              cy={320}
              r={22}
              fill="none"
              stroke={GREEN}
              strokeWidth={6}
              opacity={answer}
            />
          ) : (
            <path
              d={`M 1794 ${298 + i * 230} l 44 44 M 1838 ${298 + i * 230} l -44 44`}
              stroke={red}
              strokeWidth={6}
              strokeLinecap="round"
              opacity={reject[i]}
            />
          )}
        </g>
      ))}
    </g>
  );
}
