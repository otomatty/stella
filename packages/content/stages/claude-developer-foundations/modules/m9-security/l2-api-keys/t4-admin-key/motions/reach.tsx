// 文と動きの対応 (左に 2 種類のキー、右に行き先)
// 0 「Admin キーは、組織を管理する API に使います。」琥珀の Admin キーの札と「Admin API」の札が出て、矢印でつながる。
// 1 「使用量やレート制限を調べる API にも、使えます。」下に 2 つの API の札が出て、矢印でつながる。
// 2 「一方で、Admin キーでは、Claude を呼べません。」Claude の絵が出て、キーから破線の矢印と赤の ✕。
// 3 「Claude を呼ぶのは、Developer API キーの役目です。」要約のサーバーと青いキーの札が出て、Claude へ矢印と緑の ✓。
// 4 「Admin キーを持つプログラムは、組織を管理できます。」Admin キーの札と 3 つの API の札にピンクの枠。
// 5 「だから、要約のサーバーには、このキーを渡しません。」Admin キーからサーバーへの破線の矢印に赤の ✕。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// Admin キーの札 中心 [330,300]、API の札 中心 [1350,160]・[1350,260]・[1350,360]、Claude 中心 [1350,780]、要約のサーバー 中心 [330,700]
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Arr,
  Check,
  Chip,
  ClaudeBox,
  colors,
  Cross,
  KeyTag,
  keyTagWidth,
  progress,
  Ring,
  Stage,
  useBeats,
} from "./lib/kit";

const apis = ["Admin API", "使用量とコストの API", "レート制限の API"];

export default function Reach({ beats }: MotionProps) {
  const at = useBeats(beats, [2.8, 3.0, 3.0, 3.2, 3.2, 3.0]);
  const keyW = keyTagWidth(30, "sk-ant-admin...");
  return (
    <Stage>
      <KeyTag
        x={330}
        y={300}
        color={colors.amber}
        text="sk-ant-admin..."
        font={30}
        amount={progress(at(0), 0, 0.4)}
      />
      {apis.map((a, i) => {
        const beat = i === 0 ? 0 : 1;
        const d = i === 0 ? 0.4 : 0.1 + (i - 1) * 0.4;
        return (
          <g key={a}>
            <Chip
              x={1350}
              y={160 + i * 100}
              text={a}
              color={colors.amber}
              font={28}
              amount={progress(at(beat), d + 0.1, 0.4)}
            />
            <Arr
              x1={330 + keyW / 2 + 15}
              y1={300}
              x2={1050}
              y2={160 + i * 100}
              color={colors.amber}
              amount={progress(at(beat), d + 0.3, 0.5)}
            />
          </g>
        );
      })}
      <ClaudeBox x={1350} y={790} size={200} amount={progress(at(2), 0, 0.4)} />
      <Arr
        x1={330 + keyW / 2 + 15}
        y1={340}
        x2={1170}
        y2={720}
        color={colors.faint}
        dashed
        amount={progress(at(2), 0.3, 0.5)}
      />
      <Cross x={850} y={528} s={1.4} amount={progress(at(2), 0.6, 0.3)} />
      <Chip
        x={330}
        y={700}
        text="要約のサーバー"
        color={colors.blue}
        solid
        font={30}
        amount={progress(at(3), 0, 0.4)}
      />
      <KeyTag
        x={330}
        y={790}
        color={colors.blue}
        text="Developer API"
        font={28}
        amount={progress(at(3), 0.3, 0.4)}
      />
      <Arr
        x1={580}
        y1={790}
        x2={1130}
        y2={790}
        color={colors.blue}
        amount={progress(at(3), 0.5, 0.5)}
      />
      <Check x={870} y={750} s={1.4} amount={progress(at(3), 0.8, 0.3)} />
      <Ring x={330} y={300} w={keyW + 50} h={90} r={26} amount={progress(at(4), 0, 0.4)} />
      <Ring x={1350} y={260} w={560} h={340} r={26} amount={progress(at(4), 0.2, 0.4)} />
      <Arr
        x1={330}
        y1={360}
        x2={330}
        y2={640}
        color={colors.faint}
        dashed
        amount={progress(at(5), 0, 0.5)}
      />
      <Cross x={330} y={500} s={1.4} amount={progress(at(5), 0.5, 0.3)} />
    </Stage>
  );
}
