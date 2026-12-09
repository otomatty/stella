import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { Text } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const lines = [
  "try {",
  "  return await readCopies();",
  "} catch (error) {",
  "  // 失敗の理由を message に入れたあと",
  "  throw new Error(`取り寄せ処理: ${message}`, {",
  "    cause: error,",
  "  });",
  "}",
];
const violet = "#6544b2";
const blue = "#176486";

export default function WrappedError({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const [reason, context, nested] = beats;
  if (!reason || !context || !nested) return null;

  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      <CodePane
        x={80}
        y={270}
        width={885}
        time={time}
        lines={lines}
        lit={[
          { at: reason.start, lines: [1] },
          { at: context.start, lines: [4] },
          { at: nested.start, lines: [5] },
        ]}
        underlines={[
          { line: 4, text: "new Error", color: violet, from: context.start },
          { line: 5, text: "cause", color: blue, from: nested.start },
        ]}
      />
      <g opacity={fadeAt(time, context.start)}>
        <rect
          x={1040}
          y={218}
          width={786}
          height={500}
          rx={22}
          fill="#f1e9ff"
          stroke={violet}
          strokeWidth={4}
        />
        <Text x={1090} y={292} anchor="start" size={36} fill={violet}>
          外側の Error
        </Text>
        <Text x={1090} y={364} anchor="start" size={36} fill={violet}>
          取り寄せ処理: 冊数ではありません
        </Text>
      </g>
      <g opacity={fadeAt(time, nested.start)}>
        <rect
          x={1100}
          y={425}
          width={666}
          height={233}
          rx={16}
          fill="#dff3fa"
          stroke={blue}
          strokeWidth={4}
        />
        <Text x={1150} y={500} anchor="start" size={36} fill={blue}>
          cause に残す元の Error
        </Text>
        <Text x={1150} y={574} anchor="start" size={38} fill={blue}>
          冊数ではありません
        </Text>
      </g>
    </svg>
  );
}
