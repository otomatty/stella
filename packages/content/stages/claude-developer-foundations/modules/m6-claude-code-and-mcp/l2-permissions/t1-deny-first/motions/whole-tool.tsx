// 文と動きの対応 (左に 2 つの設定、右に Claude が使えるツールの枠 2 つ)
// 0 「拒否には、ツールの名前だけを書くこともできます。」上の設定が出て 3 行目を明るくし Bash に赤の下線。上の枠に Read・WebFetch・Bash の札。
// 1 「Bash だけの拒否は、Bash を Claude の候補から外します。」Bash の札が薄くなり、赤の ✕ と「候補から外れる」。
// 2 「Bash(rm *) のように絞ると、ツールは残ります。」下の設定が出て Bash(rm *) に赤の下線。下の枠に 3 つの札 (Bash も残る)。
// 3 「そのうえで、rm に一致する呼び出しだけが止まります。」下の枠に命令の札が出て、赤の ✕。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Cross, colors, Panel, Tag } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const A_LINES = ["{", '  "permissions": {', '    "deny": ["Bash"]', "  }", "}"];
const B_LINES = ["{", '  "permissions": {', '    "deny": ["Bash(rm *)"]', "  }", "}"];
const TOOLS = [
  { name: "Read", x: 1260 },
  { name: "WebFetch", x: 1480 },
  { name: "Bash", x: 1700 },
];

export default function WholeTool({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.4, 3, 2.4, 3]);
  const gone = progress(at(1), 0, 0.5);
  return (
    <Stage>
      <Appear x={528} y={423} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-528 -423)">
          <text x={40} y={268} fontSize={28} fill={colors.ink}>
            ツール名だけの拒否
          </text>
          <CodePane
            lines={A_LINES}
            x={40}
            y={290}
            width={976}
            fontSize={28}
            time={time}
            lit={[
              { at: beats[0].start, lines: [2] },
              { at: beats[2].start, lines: [] },
            ]}
            underlines={[
              { line: 2, text: "Bash", color: colors.deny, nth: 0, from: beats[0].start },
            ]}
          />
        </g>
      </Appear>
      <Appear x={528} y={783} amount={progress(at(2), 0, 0.5)}>
        <g transform="translate(-528 -783)">
          <text x={40} y={628} fontSize={28} fill={colors.ink}>
            コマンドを絞った拒否
          </text>
          <CodePane
            lines={B_LINES}
            x={40}
            y={650}
            width={976}
            fontSize={28}
            time={time}
            lit={[
              { at: beats[2].start, lines: [2] },
              { at: beats[3].start, lines: [2] },
            ]}
            underlines={[{ line: 2, text: "Bash(rm *)", color: colors.deny, from: beats[2].start }]}
          />
        </g>
      </Appear>
      <Panel
        x={1090}
        y={270}
        w={770}
        h={300}
        title="Claude が使えるツール"
        amount={progress(at(0), 0.1, 0.5)}
      >
        {TOOLS.map((tool) => (
          <Tag
            key={tool.name}
            text={tool.name}
            mono
            x={tool.x}
            y={400}
            opacity={tool.name === "Bash" ? 1 - 0.75 * gone : 1}
            amount={progress(at(0), 0.3, 0.4)}
          />
        ))}
        <Cross x={1700} y={400} amount={gone} size={30} />
        <text
          x={1475}
          y={510}
          textAnchor="middle"
          fontSize={28}
          fontWeight={600}
          fill={colors.deny}
          opacity={gone}
        >
          Claude の候補から外れる
        </text>
      </Panel>
      <Panel
        x={1090}
        y={630}
        w={770}
        h={300}
        title="Claude が使えるツール"
        amount={progress(at(2), 0.1, 0.5)}
      >
        {TOOLS.map((tool) => (
          <Tag
            key={tool.name}
            text={tool.name}
            mono
            x={tool.x}
            y={760}
            amount={progress(at(2), 0.3, 0.4)}
          />
        ))}
        <Tag
          text="rm -rf dist"
          mono
          x={1400}
          y={870}
          stroke={colors.deny}
          color={colors.deny}
          amount={progress(at(3), 0, 0.4)}
        />
        <Cross x={1585} y={870} amount={progress(at(3), 0.5, 0.3)} size={26} />
        <text
          x={1635}
          y={880}
          fontSize={26}
          fontWeight={600}
          fill={colors.deny}
          opacity={progress(at(3), 0.5, 0.3)}
        >
          止まる
        </text>
      </Panel>
    </Stage>
  );
}
