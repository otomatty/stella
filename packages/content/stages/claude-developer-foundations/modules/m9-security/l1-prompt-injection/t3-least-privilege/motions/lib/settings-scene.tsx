import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane } from "../../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../../remotion/motions";
import { type CardState, Palette, type Tool } from "./palette";
import { progress, Stage, useBeats } from "./shared";
import { colors } from "./ui";

const full = [
  "const options = {",
  '  allowedTools: ["Read", "Grep", "Glob"],',
  '  permissionMode: "dontAsk",',
  '  disallowedTools: ["Edit", "Write"],',
  "};",
];

const SECONDS = {
  1: [3.0, 2.4, 3.4],
  2: [3.0, 3.0, 3.4],
  3: [3.6, 3.0],
} as const;

/** 同じコードの枠と同じツールの札を、3 つの場面で続けて使う。phase = 1 (allowedTools)・2 (dontAsk)・3 (disallowedTools)。 */
export function SettingsScene({ beats, phase }: { beats: MotionProps["beats"]; phase: 1 | 2 | 3 }) {
  const at = useBeats(beats, SECONDS[phase]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const listed = phase === 1 ? progress(at(0), 0.8, 0.4) : 1;
  const check = phase === 1 ? progress(at(1), 0.2, 0.4) : 1;
  const free = phase === 1 ? progress(at(2), 0.4, 0.4) : 1;
  const denied = phase === 1 ? 0 : phase === 2 ? progress(at(1), 0.4, 0.4) : 1;
  const seen = phase === 1 ? 0 : phase === 2 ? progress(at(2), 0.3, 0.4) : 1;
  const gone = phase === 3 ? progress(at(1), 0.3, 0.5) : 0;
  const states: Partial<Record<Tool, CardState>> = {};
  for (const t of ["Read", "Grep", "Glob"] as const) {
    states[t] = {
      color: listed > 0.5 ? colors.green : colors.gray,
      mark: "check",
      markAmt: check,
    };
  }
  for (const t of ["Edit", "Write", "Bash"] as const) {
    const hidden = t !== "Bash";
    const vanished = hidden && gone > 0.5;
    states[t] = {
      mark: "cross",
      markAmt: denied * (1 - (hidden ? gone : 0)),
      sub: vanished ? "消える" : denied > 0.5 ? "断られる" : "消えない",
      subColor: !vanished && denied > 0.5 ? colors.red : colors.ink,
      subAmt: Math.max(free, denied),
      sub2: hidden ? "見えている" : undefined,
      sub2Amt: seen * (1 - gone),
      ghost: hidden ? gone : 0,
    };
  }
  const swap =
    phase === 1
      ? []
      : phase === 2
        ? [{ line: 2, to: full[2], at: beats[0].start }]
        : [{ line: 3, to: full[3], at: beats[0].start }];
  const lines = [full[0], full[1], phase === 3 ? full[2] : "", "", full[4]];
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={24}
        y={330}
        width={976}
        time={time}
        swaps={swap}
        lit={[{ at: beats[0].start, lines: [phase] }]}
      />
      <Palette amount={phase === 1 ? progress(at(0), 0.5, 0.5) : 1} states={states} />
    </Stage>
  );
}
