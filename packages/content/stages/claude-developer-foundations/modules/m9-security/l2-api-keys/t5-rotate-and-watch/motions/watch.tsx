// 文と動きの対応 (キーごとの使用量の棒を組み立てる)
// 0 「使用量は、キーごとに分けて見られます。」3 本のキーの棒が出る。
// 1 「多く使っているキーも、順位で分かります。」棒の左に順位 1・2・3 が出る。
// 2 「急に増えたキーがあれば、漏れていないか疑います。」3 位の棒が伸び、ピンクの枠と「急に増えた」が出る。
// 3 「上限を付けておくと、急な増え方にも備えられます。」破線の上限と「上限」の文字が出る。
// 4 「集計のジョブには、専用の Admin キーを用意します。」下に集計のジョブの札と、専用の Admin キーの札が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 棒 [480,230,560,60]・[480,350,300,60]・[480,470,120→760,60]、上限の線 x=1300、集計のジョブ 中心 [330,800]
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Arr,
  Chip,
  colors,
  KeyTag,
  Label,
  progress,
  Ring,
  Stage,
  useBeats,
} from "./lib/kit";

const rows = [
  { name: "本番の要約", y: 260, len: 560, color: colors.amber },
  { name: "夜間の集計", y: 380, len: 300, color: colors.violet },
  { name: "検証", y: 500, len: 120, color: colors.blue },
];
const X0 = 480;

export default function Watch({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 2.8, 3.2, 3.2, 3.4]);
  const jump = progress(at(2), 0.1, 0.8);
  return (
    <Stage>
      {rows.map((r, i) => {
        const len = i === 2 ? r.len + (1000 - r.len) * jump : r.len;
        return (
          <g key={r.name}>
            <Label
              x={X0 - 30}
              y={r.y + 10}
              text={r.name}
              font={30}
              anchor="end"
              amount={progress(at(0), i * 0.3, 0.4)}
            />
            <Appear amount={progress(at(0), i * 0.3, 0.4)}>
              <rect x={X0} y={r.y - 30} width={len} height={60} rx={12} fill={r.color} />
            </Appear>
            <Label
              x={X0 - 330}
              y={r.y + 10}
              text={`${i + 1}`}
              font={36}
              color={colors.accent}
              amount={progress(at(1), i * 0.3, 0.4)}
            />
          </g>
        );
      })}
      <Ring x={985} y={500} w={1030} h={110} r={26} amount={progress(at(2), 0.7, 0.3)} />
      <Label
        x={1470}
        y={420}
        text="急に増えた"
        font={30}
        color={colors.accent}
        amount={progress(at(2), 0.8, 0.3)}
        anchor="end"
      />
      <Appear amount={progress(at(3), 0, 0.5)}>
        <line
          x1={1560}
          y1={200}
          x2={1560}
          y2={580}
          stroke={colors.muted}
          strokeWidth={5}
          strokeDasharray="14 10"
        />
      </Appear>
      <Label
        x={1560}
        y={170}
        text="上限"
        font={30}
        color={colors.muted}
        amount={progress(at(3), 0.2, 0.4)}
      />
      <Chip
        x={330}
        y={800}
        text="集計のジョブ"
        color={colors.blue}
        solid
        font={30}
        amount={progress(at(4), 0, 0.4)}
      />
      <Arr
        x1={500}
        y1={800}
        x2={700}
        y2={800}
        color={colors.amber}
        amount={progress(at(4), 0.3, 0.4)}
      />
      <KeyTag
        x={1000}
        y={800}
        color={colors.amber}
        text="専用の Admin キー"
        font={30}
        amount={progress(at(4), 0.5, 0.4)}
      />
    </Stage>
  );
}
