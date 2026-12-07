// 文と動きの対応 (左にコード、右に会話の長さの帯)
// 0 「同じ仕事の会話が、長くなることもあります。」青い帯が長く伸びる。
// 1 「使っているものを、確かめる操作があります。」1 行目を明るくし、帯をピンクの枠で囲む。
// 2 「そのうえで、履歴を要約して続ける操作を使います。」2 行目を明るくし、帯が短い「要約」になる。
// 3 「会話は短くなり、同じ仕事の続きができます。」○。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Ring, Panel, colors } from "./lib/parts";
import { progress, Stage, useBeats, useTime } from "./lib/shared";

export const lines = ["/context", "/compact"];

export default function Long({ beats }: MotionProps) {
  const at = useBeats(beats);
  const time = useTime();
  const grow = progress(at(0), 0.2, 0.9);
  const shrink = progress(at(2), 0.2, 0.9);
  const fill = 0.88 * grow * (1 - shrink) + 0.28 * grow * shrink;
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={24}
        y={400}
        width={460}
        fontSize={48}
        time={time}
        lit={[
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [1] },
        ]}
        underlines={[
          { line: 0, text: "/context", color: colors.accent, from: beats[1].start },
          { line: 1, text: "/compact", color: colors.blue, from: beats[2].start },
        ]}
      />
      <Panel
        x={640}
        y={360}
        width={1220}
        height={250}
        title="在庫テストの調査の会話"
        amount={progress(at(0), 0, 0.4)}
      >
        <rect
          x={40}
          y={80}
          width={1140}
          height={100}
          rx={20}
          fill="white"
          stroke={colors.gray}
          strokeWidth={4}
        />
        <rect
          x={40}
          y={80}
          width={1140 * fill}
          height={100}
          rx={20}
          fill={colors.blue}
          opacity={shrink > 0.5 ? 1 : 0.55}
        />
        <text
          x={40 + 1140 * fill - 30}
          y={146}
          textAnchor="end"
          fontSize={40}
          fontWeight={600}
          fill="white"
          opacity={shrink}
        >
          要約
        </text>
        <rect
          x={30}
          y={70}
          width={1160}
          height={120}
          rx={26}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
          opacity={progress(at(1), 0, 0.3) * (1 - progress(at(2), 0, 0.2))}
        />
      </Panel>
      <Ring x={1830} y={330} amount={progress(at(3), 0, 0.3)} size={26} />
    </Stage>
  );
}
