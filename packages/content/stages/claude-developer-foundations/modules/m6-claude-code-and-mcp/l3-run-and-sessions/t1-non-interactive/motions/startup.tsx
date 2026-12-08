// 文と動きの対応 (左に 2 つのコマンド、右にリポジトリ)
// 0 「通常の対話なしの実行は、起動のときにも働きます。」1 行目を明るくし、リポジトリの枠へ矢印。
// 1 「リポジトリに書かれたフックを、そのまま動かします。」フックの札 (琥珀)。
// 2 「MCP サーバーにも、そのままつなぎます。」MCP サーバーの札 (紫)。
// 3 「信頼の確認は、表示されません。」点線の「信頼の確認」の札に ✕。
// 4 「自動の読み込みを省くには、小さく起動するオプションを付けます。」2 行目を明るくし --bare にピンクの下線。2 つの札に ✕。
// 5 「フックが要る実行では、このオプションは使いません。」「フックが要るなら使わない」の札。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, Cross, MONO, Panel, colors } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useTime } from "./lib/shared";

export const lines = [
  'claude -p "テストを実行して要約してください"',
  'claude --bare -p "テストを実行して要約してください"',
];

function Card({
  y,
  title,
  file,
  color,
  amount,
  opacity,
}: {
  y: number;
  title: string;
  file: string;
  color: string;
  amount: number;
  opacity: number;
}) {
  return (
    <Appear x={1170} y={y} amount={amount} opacity={opacity}>
      <rect width={650} height={150} rx={18} fill="white" stroke={color} strokeWidth={6} />
      <text x={36} y={64} fontSize={40} fontWeight={700} fill={colors.ink}>
        {title}
      </text>
      <text x={36} y={114} fontFamily={MONO} fontSize={30} fill={color}>
        {file}
      </text>
    </Appear>
  );
}

export default function Startup({ beats }: MotionProps) {
  const at = useBeats(beats);
  const time = useTime();
  const dim = progress(at(4), 0, 0.4);
  const cardOpacity = 1 - 0.6 * dim;
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={24}
        y={420}
        width={976}
        fontSize={33}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[4].start, lines: [1] },
        ]}
        underlines={[{ line: 1, text: "--bare", color: colors.accent, from: beats[4].start }]}
      />
      <Arrow
        from={{ x: 1010, y: 472 }}
        to={{ x: 1090, y: 472 }}
        color={colors.ink}
        draw={progress(at(0), 0.3, 0.4)}
        width={6}
      />
      <Panel
        x={1100}
        y={300}
        width={780}
        height={470}
        title="リポジトリ"
        amount={progress(at(0), 0.2, 0.4)}
      />
      <Card
        y={350}
        title="フック"
        file=".claude/settings.json"
        color={colors.amber}
        amount={progress(at(1), 0, 0.4)}
        opacity={cardOpacity}
      />
      <Card
        y={540}
        title="MCP サーバー"
        file=".mcp.json"
        color={colors.violet}
        amount={progress(at(2), 0, 0.4)}
        opacity={cardOpacity}
      />
      <Cross x={1134} y={425} amount={progress(at(4), 0.4, 0.3)} size={16} />
      <Cross x={1134} y={615} amount={progress(at(4), 0.6, 0.3)} size={16} />
      <Chip
        x={480}
        y={700}
        text="信頼の確認"
        color={colors.gray}
        dashed
        font={36}
        amount={progress(at(3), 0, 0.4)}
      />
      <Cross x={680} y={700} amount={progress(at(3), 0.3, 0.3)} />
      <Chip
        x={480}
        y={830}
        text="フックが要るなら使わない"
        color={colors.amber}
        font={34}
        amount={progress(at(5), 0, 0.4)}
      />
    </Stage>
  );
}
