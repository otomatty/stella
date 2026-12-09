import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const x = 1080;
const step = 312;
const sequential = ["const a = await stockAt(1);", "const b = await stockAt(2);", "return a + b;"];
const concurrent = [
  "const [a, b] = await Promise.all([",
  "  stockAt(1), stockAt(2),",
  "]);",
  "return a + b;",
];

export default function CompareTimeline({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const first = fadeAt(time, beats[0].start, 0.8);
  const second = fadeAt(time, beats[0].start + 0.8, 0.8);
  const simultaneous = fadeAt(time, beats[1].start, 1.25);
  const totals = fadeAt(time, beats[4].start, 0.4);
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      <Text x={120} y={180} anchor="start" size={42}>
        順に問い合わせる
      </Text>
      <CodePane
        x={120}
        y={220}
        width={820}
        time={time}
        lines={sequential}
        lit={[{ at: beats[0].start, lines: [0, 1] }]}
      />
      <Text x={120} y={490} anchor="start" size={42}>
        同時に問い合わせる
      </Text>
      <CodePane
        x={120}
        y={530}
        width={820}
        time={time}
        lines={concurrent}
        lit={[
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [0, 1] },
          { at: beats[3].start, lines: [0] },
          { at: beats[4].start, lines: [3] },
        ]}
      />
      {[0, 300, 600].map((ms, i) => (
        <g key={ms}>
          <path d={`M${x + i * step} 220v502`} stroke="#d4d4dd" strokeWidth={2} />
          <Text x={x + i * step} y={195} size={30}>
            {ms} ms
          </Text>
        </g>
      ))}
      <rect x={x} y={254} width={step * first} height={62} rx={12} fill={BLUE} />
      <rect x={x + step} y={254} width={step * second} height={62} rx={12} fill={VIOLET} />
      <Text x={x + step / 2} y={296} size={32} fill="#fff" opacity={first}>
        分館 1
      </Text>
      <Text x={x + step * 1.5} y={296} size={32} fill="#fff" opacity={second}>
        分館 2
      </Text>
      <rect x={x} y={529} width={step * simultaneous} height={62} rx={12} fill={BLUE} />
      <rect x={x} y={607} width={step * simultaneous} height={62} rx={12} fill={VIOLET} />
      <Text x={x + step / 2} y={571} size={32} fill="#fff" opacity={simultaneous}>
        分館 1
      </Text>
      <Text x={x + step / 2} y={649} size={32} fill="#fff" opacity={simultaneous}>
        分館 2
      </Text>
      <Text x={x + step * 2} y={371} size={34} opacity={totals}>
        8 冊・約 0.6 秒
      </Text>
      <Text x={x + step} y={750} size={34} opacity={totals}>
        8 冊・約 0.3 秒
      </Text>
    </svg>
  );
}
