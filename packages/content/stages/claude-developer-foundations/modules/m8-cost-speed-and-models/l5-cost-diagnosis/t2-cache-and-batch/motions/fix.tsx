// 文と動きの対応 (左に system のコード、右に処理の時刻とキャッシュの有効期間)
// 0 「バッチの処理は、非同期で同時に進みます。」時間の軸に q-0001 (0 分) と q-0002 (12 分) の点が出る。
// 1 「5 分のキャッシュは、12 分後の処理まで残りません。」灰の 5 分の棒が出て、q-0002 の横に赤い ✕。
// 2 「有効期間を、1 時間にします。」コードの 5 行目が ttl 入りに替わり、1 時間の棒が出て ✕ が緑の ○ に替わる。
// 3 「1 時間の書き込みは、通常入力の 2 倍の単価です。」「書き込み 2 倍」の札。
// 4 「それでも、読み込みの割合は 30 から 98 パーセントと幅があります。」「読み込み 30〜98 パーセント」の札。
// 5 「見積もりには、当たらない分も入れておきます。」4 の札が「当たらない分も見積もる」に替わり、枠で囲む。
import { GREEN, RED } from "../../../../../../../remotion/lib/kit";
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Focus, MONO, SETUP_CODE, Tag } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { useSeconds } from "./lib/time";

const X0 = 1130;
const MIN = 10;
const AXIS_Y = 520;

export default function Fix({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const miss = progress(at(1), 0.4, 0.4) * (1 - progress(at(2), 0.4, 0.3));
  const hit = progress(at(2), 0.7, 0.4);
  return (
    <Stage>
      <CodePane
        lines={SETUP_CODE}
        x={40}
        y={330}
        width={976}
        time={time}
        lit={[
          { at: beats[1].start, lines: [3, 4, 5] },
          { at: beats[2].start, lines: [4] },
          { at: beats[4].start, lines: [0, 1, 2, 3, 4, 5, 6] },
        ]}
        underlines={[
          { line: 3, text: '"cache_control"', color: colors.cache, from: beats[1].start },
          { line: 4, text: '"ttl"', color: colors.cache, from: beats[2].start + 0.3 },
        ]}
        swaps={[{ line: 4, to: '    "type": "ephemeral", "ttl": "1h"', at: beats[2].start }]}
      />
      <Appear x={X0} y={AXIS_Y} amount={progress(at(0), 0, 0.4)}>
        <text y={-150} fontSize={28} fontWeight={700} fill={colors.ink}>
          処理の時刻 (例)
        </text>
        <path
          d={`M 0 0 H ${60 * MIN + 30}`}
          stroke={colors.cache}
          strokeWidth={5}
          strokeLinecap="round"
        />
        {[5, 60].map((m) => (
          <g key={m}>
            <path d={`M ${m * MIN} -10 V 10`} stroke={colors.cache} strokeWidth={5} />
            <text x={m * MIN} y={44} textAnchor="middle" fontSize={24} fill={colors.cache}>
              {m} 分
            </text>
          </g>
        ))}
      </Appear>
      <Appear x={X0} y={AXIS_Y} amount={progress(at(0), 0.2, 0.4)}>
        <circle cx={0} cy={0} r={14} fill={colors.guide} />
        <text
          x={0}
          y={-34}
          textAnchor="start"
          fontFamily={MONO}
          fontSize={26}
          fontWeight={600}
          fill={colors.ink}
        >
          q-0001
        </text>
      </Appear>
      <Appear x={X0} y={AXIS_Y} amount={progress(at(0), 0.4, 0.4)}>
        <circle cx={12 * MIN} cy={0} r={14} fill={colors.guide} />
        <text
          x={12 * MIN}
          y={-34}
          textAnchor="start"
          fontFamily={MONO}
          fontSize={26}
          fontWeight={600}
          fill={colors.ink}
        >
          q-0002
        </text>
      </Appear>
      <Appear x={X0 + 12 * MIN + 52} y={AXIS_Y - 6} amount={miss}>
        <path
          d="M -16 -16 L 16 16 M 16 -16 L -16 16"
          stroke={RED}
          strokeWidth={6}
          strokeLinecap="round"
        />
      </Appear>
      <Appear x={X0 + 12 * MIN + 52} y={AXIS_Y - 6} amount={hit}>
        <circle r={20} fill="none" stroke={GREEN} strokeWidth={6} />
      </Appear>
      <Appear x={X0} y={600} amount={progress(at(1), 0, 0.4)}>
        <rect width={5 * MIN} height={40} rx={8} fill={colors.cache} />
        <text x={5 * MIN + 16} y={30} fontSize={24} fill={colors.ink}>
          5 分のキャッシュ
        </text>
      </Appear>
      <Appear x={X0} y={670} amount={progress(at(2), 0.3, 0.5)}>
        <rect width={60 * MIN} height={40} rx={8} fill={colors.cache} />
        <text x={20} y={30} fontSize={24} fontWeight={600} fill="white">
          1 時間のキャッシュ
        </text>
      </Appear>
      <Tag x={X0} y={750} text="書き込み 2 倍" amount={progress(at(3), 0, 0.4)} />
      <Tag
        x={X0}
        y={830}
        text="読み込み 30〜98 パーセント"
        amount={progress(at(4), 0, 0.4) * (1 - progress(at(5), 0, 0.3))}
      />
      <Tag x={X0} y={830} text="当たらない分も見積もる" amount={progress(at(5), 0.2, 0.4)} />
      <Focus
        x={X0}
        y={830}
        width={322}
        height={50}
        amount={progress(at(5), 0.4, 0.4)}
        radius={30}
      />
    </Stage>
  );
}
