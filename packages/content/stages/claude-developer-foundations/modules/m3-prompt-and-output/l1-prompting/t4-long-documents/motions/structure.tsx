// 文と動きの対応 (左にコード、右に図)
// 0 「長い資料は、プロンプトの先頭に置きます。」1〜6 行目を明るくし、右に青の規約の札に「1」。
// 1 「資料は、document というタグで包みます。」1・6 行目を明るくし document に琥珀の下線。
// 2 「出どころは、source というタグで添えます。」2 行目を明るくし source に琥珀の下線。規約の札に琥珀の「出どころ」。
// 3 「質問は、いちばん最後に書きます。」7 行目を明るくし、紫の質問の札に「2」。
// 4 「答える前に、関係する条文を引用させる方法もあります。」ピンクの「先に引用させる」の札が二つの札の間に入る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, FigureScene } from "./lib/kit";
import { Policy, Question } from "./lib/blocks";

const lines = [
  "const prompt = `<document>",
  "  <source>返品の規約</source>",
  "  <document_content>",
  // biome-ignore lint/suspicious/noTemplateCurlyInString: 見本のコードの文字列
  "    ${policy}",
  "  </document_content>",
  "</document>",
  // biome-ignore lint/suspicious/noTemplateCurlyInString: 見本のコードの文字列
  "<instructions>${question}</instructions>`;",
];
const num = (n: string) => (
  <g>
    <circle r={30} fill={colors.ink} />
    <text y={11} textAnchor="middle" fontSize={34} fontWeight={700} fill="white">
      {n}
    </text>
  </g>
);
export default function Structure(props: MotionProps) {
  return (
    <FigureScene
      {...props}
      code={{
        lines,
        y: 340,
        fontSize: 28,
        lit: [[0, 1, 2, 3, 4, 5], [0, 5], [1], [6], null],
        underlines: [
          { line: 0, text: "document", color: colors.amber, beat: 1 },
          { line: 1, text: "source", color: colors.amber, beat: 2 },
        ],
      }}
      els={[
        { at: 0, x: 1450, y: 400, node: <Policy w={520} h={300} /> },
        { at: 0, x: 1190, y: 270, node: num("1") },
        { at: 2, x: 1700, y: 270, node: <Chip text="出どころ" color={colors.amber} font={30} /> },
        { at: 3, x: 1450, y: 780, node: <Question w={520} h={110} /> },
        { at: 3, x: 1190, y: 780, node: num("2") },
        {
          at: 4,
          x: 1450,
          y: 600,
          node: <Chip text="先に引用させる" color={colors.pink} solid font={32} />,
        },
      ]}
    />
  );
}
