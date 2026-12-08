// 文と動きの対応 (左にコード、右にキーの道のり。コードの枠は [24,300,976,402]、1 行 39px)
// 0 「Admin キーは、組織の管理者が、コンソールで作ります。」道のりの 1 つ目「組織の管理者」が出る。
// 1 「秘密の値は、作ったときに一度だけ表示されます。」2 つ目「秘密の値」が出る。
// 2 「その値は、秘密の管理場所に保管します。」3 つ目「秘密の管理場所」が出る。
// 3 「運用のジョブは、環境変数でそのキーを読みます。」4 つ目「運用のジョブ」が出る。1〜2 行目を明るくする。
// 4 「Admin API を呼ぶと、組織のキーの一覧が返ります。」5 つ目「Admin API」が出る。3〜8 行目を明るくする。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 道のりの札 [1300,115,520,110]・[1300,290,520,110]・[1300,465,520,110]・[1300,640,520,110]・[1300,815,520,110]
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Arr, colors, progress, Stage, useBeats, useSeconds } from "./lib/kit";

const code = [
  'export ANTHROPIC_API_KEY="sk-ant-admin01-..."',
  "client = anthropic.Anthropic()",
  "api_keys = client.organization.api_keys.list(",
  '    limit=10, status="active",',
  '    workspace_id="wrkspc_..."',
  ")",
  "for api_key in api_keys:",
  '    print(f"{api_key.id}: {api_key.name}")',
];
const nodes = [
  { title: "組織の管理者", sub: "コンソールで作る", color: colors.amber },
  { title: "秘密の値", sub: "一度だけ表示される", color: colors.amber },
  { title: "秘密の管理場所", sub: "ここに保管する", color: colors.amber },
  { title: "運用のジョブ", sub: "環境変数で読む", color: colors.blue },
  { title: "Admin API", sub: "キーの一覧が返る", color: colors.muted },
];
const X = 1300;
const Y0 = 170;
const STEP = 175;

export default function Trace({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.4, 3.0, 2.6, 3.0, 3.4]);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={300}
        width={976}
        fontSize={28}
        time={time}
        lit={[
          { at: beats[3].start, lines: [0, 1] },
          { at: beats[4].start, lines: [2, 3, 4, 5, 6, 7] },
        ]}
      />
      {nodes.map((n, i) => {
        const y = Y0 + i * STEP;
        return (
          <g key={n.title}>
            {i > 0 && (
              <Arr
                x1={X}
                y1={y - STEP + 60}
                x2={X}
                y2={y - 60}
                color={colors.muted}
                amount={progress(at(i), 0, 0.4)}
              />
            )}
            <Appear x={X} y={y} amount={progress(at(i), 0.2, 0.4)}>
              <rect
                x={-260}
                y={-55}
                width={520}
                height={110}
                rx={20}
                fill="#fff"
                stroke={n.color}
                strokeWidth={5}
              />
              <text y={-6} textAnchor="middle" fontSize={34} fontWeight={700} fill={n.color}>
                {n.title}
              </text>
              <text y={36} textAnchor="middle" fontSize={26} fill={colors.muted}>
                {n.sub}
              </text>
            </Appear>
          </g>
        );
      })}
    </Stage>
  );
}
