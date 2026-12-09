// 診断を出したあと、同じ枠の return の抜けた行を差し替える。
// 内側の票が外側の票に重なり、最後の then で合計を読む。
import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, LINE, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const lines = [
  "const stockAt = (branch: number) =>",
  "  Promise.resolve(branch);",
  "const addSecond = (a: number) => {",
  "  stockAt(3).then((b) => a + b);",
  "};",
  "const total: Promise<number> = stockAt(1).then(",
  "  (a) => a > 0 ? addSecond(a) : a,",
  ");",
  "total.then((copies) => console.log(copies));",
];

export default function ReturnStock({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const enter = (i: number) => fadeAt(time, beats[i].start, 0.6);
  const corrected = enter(4);
  const merged = enter(5);
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" aria-hidden="true">
      <CodePane
        x={48}
        y={230}
        width={976}
        time={time}
        lines={lines}
        fontSize={26}
        lit={[0, 3, 5, 6, 3, 3, 8].map((line, i) => ({ at: beats[i].start, lines: [line] }))}
        swaps={[{ line: 3, to: "  return stockAt(3).then((b) => a + b);", at: beats[4].start }]}
        underlines={[
          { line: 3, text: "stockAt(3)", color: VIOLET, from: beats[1].start, to: beats[2].start },
          {
            line: 5,
            text: "Promise<number>",
            color: BLUE,
            from: beats[2].start,
            to: beats[3].start,
          },
          { line: 3, text: "return", color: VIOLET, from: beats[4].start, to: beats[5].start },
          { line: 3, text: "a + b", color: VIOLET, from: beats[5].start, to: beats[6].start },
          { line: 8, text: "copies", color: BLUE, from: beats[6].start },
        ]}
      />
      <g opacity={enter(2) * (1 - corrected)}>
        <rect
          x={1100}
          y={248}
          width={755}
          height={202}
          rx={20}
          fill="#f8f4ff"
          stroke={VIOLET}
          strokeWidth={4}
        />
        <Text x={1140} y={300} size={34} anchor="start" fill={VIOLET}>
          TS2322
        </Text>
        <text
          x={1140}
          y={349}
          fontFamily="'JetBrains Mono', monospace"
          fontSize={24}
          fill="#252533"
        >
          <tspan x={1140}>{"Type 'Promise<void | number>' is not"}</tspan>
          <tspan x={1140} dy={36}>
            {"assignable to type 'Promise<number>'."}
          </tspan>
        </text>
      </g>
      <Text x={1477} y={518} size={36} opacity={enter(3) * (1 - corrected)}>
        値を返す分岐と返さない分岐
      </Text>
      <g opacity={corrected}>
        <rect
          x={1190}
          y={285}
          width={570}
          height={160}
          rx={20}
          fill="#f5f8ff"
          stroke={BLUE}
          strokeWidth={4}
        />
        <Text x={1475} y={344} size={40} fill={BLUE}>
          外側の Promise
        </Text>
        <Text x={1475} y={412} size={37} fill={BLUE} opacity={merged}>
          1 + 3 = 4
        </Text>
      </g>
      <g transform={`translate(0 ${-225 * merged})`} opacity={corrected * (1 - merged)}>
        <rect
          x={1190}
          y={510}
          width={570}
          height={160}
          rx={20}
          fill="#faf6ff"
          stroke={VIOLET}
          strokeWidth={4}
        />
        <Text x={1475} y={570} size={40} fill={VIOLET}>
          内側の Promise
        </Text>
        <Text x={1475} y={635} size={37}>
          1 + 3 = 4
        </Text>
      </g>
      <g opacity={enter(6)}>
        <rect
          x={1190}
          y={525}
          width={570}
          height={125}
          rx={16}
          fill="#fff"
          stroke={LINE}
          strokeWidth={3}
        />
        <Text x={1475} y={600} size={46}>
          出力 4
        </Text>
      </g>
      <Text x={1477} y={345} size={40} fill={BLUE} opacity={1 - enter(2)}>
        分館 1 の在庫
      </Text>
      <Text x={1477} y={420} size={38} fill={VIOLET} opacity={enter(1) * (1 - enter(2))}>
        分館 3 の在庫
      </Text>
    </svg>
  );
}
