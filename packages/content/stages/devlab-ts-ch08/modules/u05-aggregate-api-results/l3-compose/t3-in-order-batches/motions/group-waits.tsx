import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { Text } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const lines = [
  "for (let i = 0; i < ids.length; i += size) {",
  "  const group = ids.slice(i, i + size);",
  "  const members = await Promise.all(",
  "    group.map((id) => fetchMember(id)),",
  "  );",
  "  for (const person of members) names.push(person.name);",
  "}",
];
const groups = [
  {
    startX: 1260,
    color: "#176486",
    y: 372,
    members: [
      { id: 1, ms: 300 },
      { id: 3, ms: 100 },
      { id: 2, ms: 100 },
    ],
  },
  {
    startX: 1540,
    color: "#6544b2",
    y: 584,
    members: [
      { id: 4, ms: 300 },
      { id: 5, ms: 100 },
    ],
  },
];

export default function GroupWaits({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const [first, join, next] = beats;
  if (!first || !join || !next) return null;

  const progress = [
    fadeAt(time, first.start, join.start - first.start),
    fadeAt(time, next.start, 1.2),
  ];

  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      <CodePane
        x={70}
        y={325}
        width={940}
        fontSize={26}
        time={time}
        lines={lines}
        lit={[
          { at: first.start, lines: [3] },
          { at: join.start, lines: [2] },
          { at: next.start, lines: [1] },
        ]}
      />
      <Text x={1260} y={285} size={25}>
        開始
      </Text>
      <Text x={1540} y={285} size={25}>
        次の区切り
      </Text>
      <path d="M1260 320 H1820 M1540 320 V690" stroke="#d1c8e3" strokeWidth={4} />
      {groups.map(({ startX, color, y, members }, index) => (
        <g key={startX}>
          <Text x={1085} y={y - 34} size={27} fill={color} anchor="start">
            区切り {index + 1}
          </Text>
          {members.map(({ id, ms }, row) => {
            const lineY = y + row * 54;
            const width = 280 * Math.min(ms / 300, progress[index] ?? 0);
            return (
              <g key={id}>
                <Text x={startX - 22} y={lineY + 7} size={23} fill={color} anchor="end">
                  会員{id}
                </Text>
                <path
                  d={`M${startX} ${lineY} h${(280 * ms) / 300}`}
                  stroke="#ded9e9"
                  strokeWidth={6}
                  strokeLinecap="round"
                />
                <path
                  d={`M${startX} ${lineY} h${width}`}
                  stroke={color}
                  strokeWidth={10}
                  strokeLinecap="round"
                />
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}
