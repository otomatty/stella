import {
  CodePane,
  type CodeLit,
  type CodeUnderline,
} from "../../../../../../../../remotion/lib/code-pane";
import { Card, Check, colors, Cross, Ring, Tag } from "./parts";
import { Appear } from "./shared";

export const TOOL_LINES = [
  "- uses: anthropics/claude-code-action@v1",
  "  with:",
  "    anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}",
  '    prompt: "reports/stock.md を要約して"',
  "    claude_args: |",
  "      --model claude-opus-5-5",
  "      --permission-mode dontAsk",
  '      --allowedTools "Read"',
];
const TOOLS = [
  { name: "Edit", y: 640, ok: false },
  { name: "Bash", y: 730, ok: false },
  { name: "Read", y: 820, ok: true },
];

/** 右の図 (x=1130..1870)。amount はどれも 0〜1。 */
export function ToolsFigure({
  prompt,
  frame,
  model,
  deny,
  allow,
  end,
}: {
  prompt: number;
  frame: number;
  model: number;
  deny: number;
  allow: number;
  end: number;
}) {
  return (
    <g>
      <Card x={1130} y={190} w={740} h={110} amount={prompt}>
        <text x={36} y={66} fontSize={30} fontWeight={600} fill={colors.ink}>
          reports/stock.md を要約して
        </text>
      </Card>
      <Appear x={1500} y={650} amount={frame}>
        <rect
          x={-370}
          y={-300}
          width={740}
          height={600}
          rx={22}
          fill="none"
          stroke={colors.muted}
          strokeWidth={4}
          strokeDasharray="14 10"
        />
        <text
          x={-340}
          y={-248}
          fontFamily='"JetBrains Mono", monospace'
          fontSize={28}
          fontWeight={600}
          fill={colors.muted}
        >
          claude_args
        </text>
      </Appear>
      <Tag x={1166} y={470} text="claude-opus-5-5" fill={colors.muted} amount={model} />
      {TOOLS.map((t) => {
        const shown = t.ok ? allow : deny;
        return (
          <g key={t.name}>
            <Tag
              x={1166}
              y={t.y}
              text={t.name}
              fill={t.ok ? colors.tool : colors.muted}
              amount={shown}
            />
            {t.ok ? (
              <Check x={1400} y={t.y} amount={shown} />
            ) : (
              <Cross x={1400} y={t.y} amount={shown} />
            )}
          </g>
        );
      })}
      <Ring x={1150} y={600} width={500} height={270} radius={22} amount={end} />
    </g>
  );
}

export function ToolsCode({
  time,
  lit,
  underlines,
  count = TOOL_LINES.length,
}: {
  count?: number;
  time: number;
  lit: CodeLit[];
  underlines: CodeUnderline[];
}) {
  return (
    <CodePane
      lines={TOOL_LINES.slice(0, count)}
      x={30}
      y={260}
      width={1040}
      time={time}
      lit={lit}
      underlines={underlines}
    />
  );
}
