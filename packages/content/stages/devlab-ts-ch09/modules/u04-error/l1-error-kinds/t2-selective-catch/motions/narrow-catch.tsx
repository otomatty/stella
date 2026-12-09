import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, GREEN, LINE, RED, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const lines = [
  "function readSlip(read: () => string): unknown {",
  "  try {",
  "    return JSON.parse(read());",
  "  } catch {",
  "    // どの失敗でも",
  "    return null;",
  "  }",
  "}",
];

function Arrow({ x, y, length, color }: { x: number; y: number; length: number; color: string }) {
  return (
    <path
      d={`M${x} ${y}h${length}m-22-17 22 17-22 17`}
      fill="none"
      stroke={color}
      strokeWidth={6}
    />
  );
}

export default function NarrowCatch({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const enter = (index: number) => fadeAt(time, beats[index].start, 0.5);
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      <CodePane
        x={48}
        y={250}
        width={976}
        time={time}
        lines={lines}
        fontSize={28}
        lit={[
          { at: beats[0].start, lines: [3] },
          { at: beats[1].start, lines: [5] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [4] },
          { at: beats[4].start, lines: [5] },
          { at: beats[5].start, lines: [4, 5] },
        ]}
        swaps={[
          { line: 3, to: "  } catch (failure) {", at: beats[2].start },
          {
            line: 4,
            to: "    if (failure instanceof SyntaxError) return null;",
            at: beats[3].start,
          },
          { line: 5, to: "    throw failure;", at: beats[4].start },
        ]}
        underlines={[
          { line: 4, text: "SyntaxError", color: BLUE, from: beats[3].start },
          { line: 5, text: "throw failure", color: VIOLET, from: beats[4].start },
        ]}
      />
      <g opacity={enter(0)}>
        <rect
          x={1070}
          y={300}
          width={290}
          height={130}
          rx={18}
          fill="#fff"
          stroke={BLUE}
          strokeWidth={5}
        />
        <Text x={1215} y={355} size={38}>
          壊れた票
        </Text>
        <Text x={1215} y={406} size={30} fill={BLUE}>
          SyntaxError
        </Text>
        <rect
          x={1070}
          y={540}
          width={290}
          height={130}
          rx={18}
          fill="#fff"
          stroke={VIOLET}
          strokeWidth={5}
        />
        <Text x={1215} y={595} size={38}>
          受付機の故障
        </Text>
        <Text x={1215} y={646} size={30} fill={VIOLET}>
          RangeError
        </Text>
        <Arrow x={1362} y={365} length={66} color={BLUE} />
        <Arrow x={1362} y={605} length={66} color={VIOLET} />
        <rect
          x={1432}
          y={300}
          width={140}
          height={370}
          rx={18}
          fill="#f4f4f6"
          stroke={LINE}
          strokeWidth={4}
        />
        <Text x={1502} y={497} size={38}>
          catch
        </Text>
      </g>
      <g opacity={enter(1)}>
        <Arrow x={1574} y={365} length={60} color={BLUE} />
        <Arrow x={1574} y={605} length={60} color={VIOLET} />
        <rect
          x={1636}
          y={310}
          width={230}
          height={110}
          rx={18}
          fill="#fff"
          stroke={enter(3) > 0 ? GREEN : LINE}
          strokeWidth={5}
        />
        <Text x={1751} y={380} size={38}>
          null を返す
        </Text>
      </g>
      <g opacity={enter(1) * (1 - enter(4))}>
        <rect
          x={1636}
          y={550}
          width={230}
          height={110}
          rx={18}
          fill="#fff"
          stroke={RED}
          strokeWidth={5}
        />
        <Text x={1751} y={620} size={38} fill={RED}>
          null を返す
        </Text>
        <Text x={1751} y={720} size={32} fill={RED}>
          故障が見えない
        </Text>
      </g>
      <g opacity={enter(4)}>
        <rect
          x={1636}
          y={550}
          width={230}
          height={110}
          rx={18}
          fill="#fff"
          stroke={GREEN}
          strokeWidth={5}
        />
        <Text x={1751} y={620} size={38} fill={GREEN}>
          外へ投げ直す
        </Text>
      </g>
      <Text x={1465} y={860} size={36} fill={VIOLET} opacity={enter(5)}>
        扱える失敗だけを拾う
      </Text>
    </svg>
  );
}
