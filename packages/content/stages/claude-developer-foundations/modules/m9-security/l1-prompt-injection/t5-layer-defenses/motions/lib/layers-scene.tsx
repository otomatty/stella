import type { MotionProps } from "../../../../../../../../remotion/motions";
import { progress, Stage, useBeats } from "./shared";
import { Arrow, Box, colors, MONO } from "./ui";

const SECONDS = { 1: [4.4, 4.0, 4.6], 2: [4.0] } as const;

type Col = { x: number; label: string; lines: { text: string; mono?: boolean }[] };
const COLS: Col[] = [
  { x: 330, label: "入口", lines: [{ text: "ふるい分け" }] },
  { x: 960, label: "処理", lines: [{ text: "tool_result", mono: true }, { text: "権限を絞る" }] },
  { x: 1590, label: "出口", lines: [{ text: "許可リスト" }] },
];

/** 入口・処理・出口の 3 つの箱を、2 つの場面で続けて使う。phase = 1 (入口と処理)・2 (出口)。 */
export function LayersScene({ beats, phase }: { beats: MotionProps["beats"]; phase: 1 | 2 }) {
  const at = useBeats(beats, SECONDS[phase]);
  const fill =
    phase === 1
      ? [progress(at(1), 0.3, 0.5), progress(at(2), 0.3, 0.5), 0]
      : [1, 1, progress(at(0), 0.3, 0.5)];
  const slots = phase === 1 ? progress(at(0), 0.3, 0.5) : 1;
  return (
    <Stage>
      {COLS.map((c, i) => {
        const filled = fill[i] > 0.5;
        return (
          <g key={c.label}>
            <Box
              x={c.x}
              y={540}
              w={480}
              h={380}
              label={c.label}
              color={filled ? colors.app : colors.gray}
              dash={!filled}
              amount={slots}
            >
              {c.lines.map((l, j) => {
                const o = fill[i];
                return (
                  <text
                    key={l.text}
                    y={c.lines.length === 1 ? 14 : j === 0 ? -30 : 50}
                    textAnchor="middle"
                    fontFamily={l.mono ? MONO : undefined}
                    fontSize={l.mono ? 34 : 40}
                    fontWeight={600}
                    fill={colors.ink}
                    opacity={o}
                  >
                    {l.text}
                  </text>
                );
              })}
            </Box>
            {i < 2 && (
              <Arrow
                from={{ x: c.x + 255, y: 540 }}
                to={{ x: c.x + 375, y: 540 }}
                color={colors.ink}
                draw={slots}
              />
            )}
          </g>
        );
      })}
    </Stage>
  );
}
