import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { Text } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const lines = [
  "async function forwardLoan() {",
  "  try {",
  "    return issueLoan();",
  "  } catch {",
  "    return undefined;",
  "  }",
  "}",
];
const violet = "#6544b2";
const blue = "#176486";

export default function CatchRoute({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const [outside, edit, inside] = beats;
  if (!outside || !edit || !inside) return null;

  const change = fadeAt(time, edit.start);
  const caught = fadeAt(time, inside.start, 0.7);
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      <CodePane
        x={90}
        y={250}
        width={888}
        time={time}
        lines={lines}
        lit={[
          { at: outside.start, lines: [2] },
          { at: edit.start, lines: [2] },
          { at: inside.start, lines: [4] },
        ]}
        swaps={[{ line: 2, to: "    return await issueLoan();", at: edit.start }]}
        underlines={[{ line: 2, text: "await", color: blue, from: edit.start }]}
      />
      <rect
        x={1040}
        y={188}
        width={770}
        height={572}
        rx={22}
        fill="#f7f3ff"
        stroke={violet}
        strokeWidth={3}
      />
      <Text x={1425} y={248} size={34} fill={violet}>
        貸出を受ける関数
      </Text>
      <rect x={1180} y={294} width={490} height={84} rx={16} fill="#e9deff" />
      <Text x={1425} y={347} size={38} fill={violet}>
        issueLoan の失敗
      </Text>
      <g opacity={1 - change}>
        <path
          d="M1670 336 H1734 V820 H1693 L1707 806 M1693 820 L1707 834"
          fill="none"
          stroke={violet}
          strokeWidth={5}
        />
        <rect x={1150} y={780} width={534} height={84} rx={16} fill={violet} />
        <Text x={1417} y={833} size={36} fill="#fff">
          呼び出し側へ 貸出中
        </Text>
      </g>
      <g opacity={change}>
        <rect x={1180} y={432} width={490} height={82} rx={16} fill="#dcf2fa" />
        <Text x={1425} y={484} size={36} fill={blue}>
          await で手続きを待つ
        </Text>
      </g>
      <g opacity={caught}>
        <path
          d="M1425 524 V566 L1413 554 M1425 566 L1437 554"
          fill="none"
          stroke={blue}
          strokeWidth={5}
        />
        <rect x={1180} y={578} width={490} height={86} rx={16} fill={blue} />
        <Text x={1425} y={633} size={36} fill="#fff">
          catch で undefined を返す
        </Text>
      </g>
    </svg>
  );
}
