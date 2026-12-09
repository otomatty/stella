import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { Text } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const lines = [
  "const loans = await fetchLoans(1);",
  "const notes = await Promise.all(",
  "  loans.map((loan) => fetchRemarks(loan.id)),",
  ");",
];
const loans = [
  { id: 11, count: "2件", y: 490 },
  { id: 15, count: "1件", y: 570 },
  { id: 12, count: "0件", y: 650 },
];
const blue = "#176486";
const violet = "#6544b2";

export default function TwoStageWaits({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const [start, ids, next, done] = beats;
  if (!start || !ids || !next || !done) return null;

  const firstWait = fadeAt(time, start.start, ids.start - start.start);
  const numbers = fadeAt(time, ids.start);
  const secondWait = fadeAt(time, next.start, done.start - next.start);
  const finished = fadeAt(time, done.start);

  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      <CodePane
        x={80}
        y={385}
        width={890}
        fontSize={30}
        time={time}
        lines={lines}
        lit={[
          { at: start.start, lines: [0] },
          { at: next.start, lines: [2] },
          { at: done.start, lines: [1] },
        ]}
        underlines={[
          { line: 0, text: "fetchLoans(1)", color: blue, from: start.start, to: next.start },
          {
            line: 2,
            text: "fetchRemarks(loan.id)",
            color: violet,
            from: next.start,
            to: done.start,
          },
        ]}
      />
      <Text x={1215} y={303} size={28} fill={blue}>
        貸出を待つ
      </Text>
      <Text x={1540} y={303} size={28} fill={violet} opacity={numbers}>
        書き込みを待つ
      </Text>
      <path d="M1050 380 H1380" stroke="#ded9e9" strokeWidth={6} strokeLinecap="round" />
      <path
        d={`M1050 380 H${1050 + 330 * firstWait}`}
        stroke={blue}
        strokeWidth={10}
        strokeLinecap="round"
      />
      <path d="M1380 380 V650" stroke="#d1c8e3" strokeWidth={3} opacity={numbers} />
      {loans.map(({ id, count, y }) => (
        <g key={id} opacity={numbers}>
          <Text x={1350} y={y + 8} size={27} fill={blue} anchor="end">
            貸出 {id}
          </Text>
          <path d={`M1380 ${y} H1710`} stroke="#ded9e9" strokeWidth={6} strokeLinecap="round" />
          <path
            d={`M1380 ${y} H${1380 + 330 * secondWait}`}
            stroke={violet}
            strokeWidth={10}
            strokeLinecap="round"
            opacity={secondWait > 0 ? 1 : 0}
          />
          <Text x={1750} y={y + 8} size={27} fill={violet} opacity={finished} anchor="start">
            {count}
          </Text>
        </g>
      ))}
      <Text x={1540} y={755} size={30} fill={violet} opacity={finished}>
        貸出の順で三つの一覧
      </Text>
    </svg>
  );
}
