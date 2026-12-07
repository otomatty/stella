// 文と動きの対応 (左にコード、右に図。コードの枠は [24,260,976,368]、1 行 39px)。term の文は共通処理が重ねるので beats に入らない。
// 0 「開発のサーバーが、このコードで、Claude を呼びます。」1〜5 行目を明るくする。サーバーの札・青いキー・3 つの箱が出て、終わり際に箱へ「?」が出る。
// (term) 「使用量は、どのワークスペースに数えられるでしょうか。」用語「ワークスペース」を中央に出す。
// 1 「確かめるには、応答のヘッダーを読みます。」6〜8 行目を明るくする。ヘッダーの札が出る。
// 2 「このヘッダーに、…ワークスペースの ID が入ります。」札の 2 行目 (ID) が出る。
// 3 「値は、開発のワークスペースの ID です。」開発の箱にピンクの枠、キーから開発の箱へ青い矢印。
// 4 「ワークスペースのキーは、そのワークスペースの中でだけ働きます。」キーから検証・本番の箱へ破線の矢印、赤の ✕。
// 5 「本番の使用量には、開発の呼び出しが混ざりません。」開発の箱の棒が伸び、本番の箱の棒は変わらない。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 開発のサーバー 中心 [1140,260]、キーの札 中心 [1140,340]、箱 [1530,170,340,200]・[1530,430,340,200]・[1530,690,340,200]
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { workspaces } from "./lib/data";
import {
  Appear,
  Arr,
  Box,
  Chip,
  colors,
  Cross,
  KeyTag,
  Label,
  progress,
  QuestionMark,
  Ring,
  Stage,
  useBeats,
  useSeconds,
} from "./lib/kit";

const code = [
  "response = client.messages.with_raw_response.create(",
  '    model="claude-opus-5-5",',
  "    max_tokens=1024,",
  "    messages=messages,",
  ")",
  "workspace_id = response.headers.get(",
  '    "anthropic-workspace-id"',
  ")",
];
const BOX_X = 1700;
const BOX_Y = [260, 520, 780];
const KEY = { x: 1140, y: 340 };

export default function Predict({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.6, 2.2, 3.4, 2.4, 3.0, 2.8]);
  const grow = progress(at(5), 0.2, 0.8);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={260}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2, 3, 4] },
          { at: beats[1].start, lines: [5, 6, 7] },
          { at: beats[5].start, lines: [0, 1, 2, 3, 4, 5, 6, 7] },
        ]}
        underlines={[
          { line: 6, text: "anthropic-workspace-id", color: colors.blue, from: beats[1].start },
        ]}
      />
      <Chip
        x={KEY.x}
        y={260}
        text="開発のサーバー"
        color={colors.blue}
        solid
        font={26}
        amount={progress(at(0), 0, 0.4)}
      />
      <KeyTag
        x={KEY.x}
        y={KEY.y}
        color={colors.blue}
        text="開発のキー"
        font={22}
        amount={progress(at(0), 0.4, 0.4)}
      />
      {workspaces.map((ws, i) => (
        <Box
          key={ws.name}
          x={BOX_X}
          y={BOX_Y[i]}
          w={340}
          h={200}
          title={ws.name}
          color={ws.color}
          amount={progress(at(0), 0.6 + i * 0.2, 0.4)}
        >
          <rect x={-120} y={34} width={240} height={26} rx={8} fill={colors.gray} />
          <rect
            x={-120}
            y={34}
            width={i === 0 ? 30 + 190 * grow : i === 1 ? 50 : 150}
            height={26}
            rx={8}
            fill={ws.color}
          />
        </Box>
      ))}
      {workspaces.map((ws, i) => (
        <QuestionMark
          key={ws.name}
          x={BOX_X + 110}
          y={BOX_Y[i] + 30}
          size={90}
          amount={progress(at(0), 0.75 + i * 0.1, 0.25) * (1 - progress(at(3), 0, 0.2))}
        />
      ))}
      <Appear amount={progress(at(1), 0.2, 0.4)}>
        <rect
          x={1020}
          y={650}
          width={400}
          height={140}
          rx={14}
          fill="white"
          stroke={colors.ink}
          strokeWidth={4}
        />
        <Label
          x={1050}
          y={702}
          text="anthropic-workspace-id:"
          font={22}
          anchor="start"
          mono
          weight={500}
        />
        <g opacity={progress(at(2), 0, 0.4)}>
          <Label
            x={1050}
            y={752}
            text="wrkspc_..."
            font={30}
            anchor="start"
            mono
            color={colors.blue}
            weight={700}
          />
        </g>
      </Appear>
      <Arr
        x1={KEY.x + 125}
        y1={KEY.y}
        x2={BOX_X - 190}
        y2={BOX_Y[0] + 20}
        color={colors.blue}
        amount={progress(at(3), 0.2, 0.6)}
      />
      <Ring x={BOX_X} y={BOX_Y[0]} w={364} h={224} r={22} amount={progress(at(3), 0.5, 0.3)} />
      {[1, 2].map((i) => (
        <g key={i}>
          <Arr
            x1={KEY.x + 125}
            y1={KEY.y + 20}
            x2={BOX_X - 190}
            y2={BOX_Y[i] - 20}
            color={colors.faint}
            dashed
            amount={progress(at(4), 0, 0.5)}
          />
          <Cross
            x={(KEY.x + 125 + BOX_X - 190) / 2 + 20}
            y={(KEY.y + 20 + BOX_Y[i] - 20) / 2}
            s={1.2}
            amount={progress(at(4), 0.4, 0.3)}
          />
        </g>
      ))}
    </Stage>
  );
}
