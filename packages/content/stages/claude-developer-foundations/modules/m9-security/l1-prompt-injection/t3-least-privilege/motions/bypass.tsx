// 文と動きの対応 (左にコード、右にツールの札)
// 0 「permissionMode を bypassPermissions にすると、権限の確認が外れます。」2 行目が出る。
// 1 「allowedTools に Read だけを書いても、Bash や Write、Edit の呼び出しは通ります。」下の 3 枚が赤の枠で「通る」。
// 2 「絞りたいときは、disallowedTools を使います。」3 行目が出て、下の 3 枚が点線の枠になり「消える」。
// 3 「bypassPermissions は、注意して使うモードです。」2 行目を明るくする。
import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Palette, type CardState, type Tool } from "./lib/palette";
import { progress, Stage, useBeats } from "./lib/shared";
import { colors } from "./lib/ui";

const full = [
  "const options = {",
  '  allowedTools: ["Read"],',
  '  permissionMode: "bypassPermissions",',
  '  disallowedTools: ["Bash", "Write", "Edit"],',
  "};",
];

export default function Bypass({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 4.6, 3.0, 2.8]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const pass = progress(at(1), 0.4, 0.4);
  const gone = progress(at(2), 0.4, 0.5);
  const states: Partial<Record<Tool, CardState>> = {
    Read: { color: colors.green, mark: "check", markAmt: 1 },
  };
  for (const t of ["Edit", "Write", "Bash"] as const) {
    states[t] = {
      color: pass > 0.5 && gone < 0.5 ? colors.red : undefined,
      sub: gone > 0.5 ? "消える" : "通る",
      subColor: gone > 0.5 ? colors.ink : colors.red,
      subAmt: Math.max(pass, gone),
      ghost: gone,
    };
  }
  return (
    <Stage>
      <CodePane
        lines={[full[0], full[1], "", "", full[4]]}
        x={24}
        y={330}
        width={976}
        time={time}
        swaps={[
          { line: 2, to: full[2], at: beats[0].start },
          { line: 3, to: full[3], at: beats[2].start },
        ]}
        lit={[
          { at: beats[0].start, lines: [2] },
          { at: beats[1].start, lines: [1, 2] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [2] },
        ]}
      />
      <Palette amount={progress(at(0), 0.2, 0.5)} states={states} />
    </Stage>
  );
}
