// 組の配列から Map を作り、size を読む。左にコード、右に図を並べる。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, LINE, PINK, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Pair, useTime } from "./common";

const lines = [
  "const rooms: [string, number][] = [",
  '  ["A1", 6],',
  '  ["B2", 10],',
  "];",
  "const capacityByRoom = new Map<string, number>(rooms);",
  "console.log(capacityByRoom.size); // 2",
  "const empty = new Map<string, number>();",
  "console.log(empty.size); // 0",
];

// 用語「Map」の文はオーバーレイに渡るため、motion の添字は 0 から 7 の 8 文。
export default function BuildMap({ beats }: MotionProps) {
  const { time, enter } = useTime(beats);
  const litLines = [[0, 1, 2, 3], [1, 2], [4], [4], [5], [5], [6], [7]];
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" aria-hidden="true">
      <CodePane
        x={48}
        y={250}
        width={976}
        time={time}
        fontSize={26}
        lines={lines}
        lit={litLines.map((ls, i) => ({ at: beats[i].start, lines: ls }))}
        underlines={[
          { line: 1, text: '"A1"', color: BLUE, from: beats[1].start },
          { line: 1, text: "6", color: VIOLET, from: beats[1].start },
          { line: 2, text: '"B2"', color: BLUE, from: beats[1].start },
          { line: 2, text: "10", color: VIOLET, from: beats[1].start },
        ]}
      />
      <g opacity={enter(0)}>
        <Text x={1100} y={220} size={34} fill="#5C5C66" weight={500} anchor="start">
          rooms
        </Text>
        <Pair x={1100} y={240} room={'"A1"'} seats="6" w={340} colored={enter(1)} />
        <Pair x={1480} y={240} room={'"B2"'} seats="10" w={340} colored={enter(1)} />
      </g>
      <g opacity={enter(2)}>
        <path d="M 1460 345 L 1460 405" stroke={PINK} strokeWidth={6} />
        <path d="M 1460 425 l -16 -30 l 32 0 z" fill={PINK} />
        <rect
          x={1100}
          y={440}
          width={720}
          height={250}
          rx={20}
          fill="#f7f8fb"
          stroke={LINE}
          strokeWidth={4}
        />
        <Text x={1130} y={488} size={34} fill="#5C5C66" weight={500} anchor="start">
          capacityByRoom
        </Text>
        <Pair x={1130} y={510} room={'"A1"'} seats="6" w={320} colored={enter(1)} />
        <Pair x={1470} y={510} room={'"B2"'} seats="10" w={320} colored={enter(1)} />
        <Text x={1290} y={670} size={34} fill={BLUE} opacity={enter(3)}>
          キー
        </Text>
        <Text x={1630} y={670} size={34} fill={VIOLET} opacity={enter(3)}>
          値
        </Text>
      </g>
      <g opacity={enter(4)}>
        <rect
          x={1100}
          y={730}
          width={340}
          height={100}
          rx={16}
          fill="#fff"
          stroke={PINK}
          strokeWidth={4}
        />
        <Text x={1180} y={795} size={38} fill={PINK}>
          size
        </Text>
        <Text x={1350} y={795} size={48} fill={PINK} opacity={enter(5)}>
          2
        </Text>
      </g>
      <g opacity={enter(6)}>
        <rect
          x={1480}
          y={730}
          width={340}
          height={100}
          rx={16}
          fill="#f7f8fb"
          stroke={LINE}
          strokeWidth={4}
          strokeDasharray="12 8"
        />
        <Text x={1560} y={795} size={34} fill="#5C5C66">
          empty
        </Text>
        <Text x={1740} y={795} size={34} fill="#5C5C66">
          空
        </Text>
      </g>
      <g opacity={enter(7)}>
        <Text x={1650} y={885} size={44} fill={PINK}>
          size は 0
        </Text>
      </g>
    </svg>
  );
}
