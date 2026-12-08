// 文と動きの対応 (左にコード、右に図。コードの枠は [24,300,860,272]、1 行 54px)
// 0 「コードでは、キーを、自分のサーバーの環境変数に置きます。」1 行目を明るくし、ANTHROPIC_API_KEY に琥珀色の下線。サーバーの箱が出て、中に琥珀色のキーの札。
// 1 「サーバーのコードは、キーを書かずに、呼ぶ準備をします。」3 行目を明るくする。サーバーの箱の下の段に「サーバーのコード」の札。
// 2 「SDK は、環境変数のキーを自動で読みます。」3 行目のまま。キーの札から下の段へ矢印。
// 3 「画面は、キーを持たずに、自分のサーバーへ問い合わせを送ります。」青い窓が出て、サーバーへ矢印。
// 4 「サーバーが、キーを付けて Claude を呼びます。」3 行目を明るくする。サーバーから Claude へ矢印、矢印の上に小さなキーの札。
// 5 「配った画面のコードに、キーはありません。」窓の中の「キーなし」に緑の○。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 窓 [950,380,240,300]、サーバー [1300,330,300,420]、Claude 中心 [1790,520]
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Arr,
  Box,
  Check,
  ClaudeBox,
  colors,
  KeyIcon,
  KeyTag,
  Label,
  progress,
  Stage,
  useBeats,
  useSeconds,
  Win,
} from "./lib/kit";

const code = [
  "// サーバーの環境変数",
  'export ANTHROPIC_API_KEY="sk-ant-..."',
  "// サーバーのコード",
  "const client = new Anthropic();",
];
const WIN = { x: 1040, y: 520, w: 220, h: 300 };
const SRV = { x: 1440, y: 520, w: 270, h: 420 };

export default function Fix({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.6, 2.4, 2.0, 2.8, 2.2, 2.0]);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={300}
        width={860}
        fontSize={34}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [] },
          { at: beats[4].start, lines: [3] },
          { at: beats[5].start, lines: [0, 1, 2, 3] },
        ]}
        underlines={[
          { line: 1, text: "ANTHROPIC_API_KEY", color: colors.amber, from: beats[0].start },
        ]}
      />
      <Win
        x={WIN.x}
        y={WIN.y}
        w={WIN.w}
        h={WIN.h}
        title="画面"
        color={colors.blue}
        amount={progress(at(3), 0, 0.5)}
      >
        <Label x={0} y={-10} text="キーなし" font={30} />
        <Check x={0} y={60} amount={progress(at(5), 0, 0.4)} />
      </Win>
      <Box
        x={SRV.x}
        y={SRV.y}
        w={SRV.w}
        h={SRV.h}
        title="自分のサーバー"
        amount={progress(at(0), 0, 0.5)}
      >
        <Label x={0} y={-80} text="環境変数" font={24} color={colors.muted} />
        <KeyTag x={0} y={-20} color={colors.amber} font={22} amount={progress(at(0), 0.4, 0.4)} />
        <Appear amount={progress(at(1), 0.2, 0.4)}>
          <rect x={-110} y={80} width={220} height={100} rx={14} fill={colors.gray} />
          <text y={120} textAnchor="middle" fontSize={24} fontWeight={600} fill={colors.ink}>
            サーバーの
          </text>
          <text y={156} textAnchor="middle" fontSize={24} fontWeight={600} fill={colors.ink}>
            コード
          </text>
        </Appear>
        <Arr
          x1={0}
          y1={16}
          x2={0}
          y2={72}
          color={colors.amber}
          amount={progress(at(2), 0.1, 0.6)}
        />
      </Box>
      <ClaudeBox x={1800} y={480} size={190} amount={progress(at(4), 0, 0.4)} />
      <Arr
        x1={WIN.x + WIN.w / 2 + 12}
        y1={WIN.y}
        x2={SRV.x - SRV.w / 2 - 12}
        y2={WIN.y}
        amount={progress(at(3), 0.4, 0.5)}
      />
      <Arr
        x1={SRV.x + SRV.w / 2 + 12}
        y1={SRV.y}
        x2={1700}
        y2={SRV.y}
        color={colors.amber}
        amount={progress(at(4), 0.2, 0.5)}
      />
      <Appear x={1655} y={SRV.y - 44} amount={progress(at(4), 0.6, 0.4)}>
        <KeyIcon color={colors.amber} size={40} />
      </Appear>
    </Stage>
  );
}
