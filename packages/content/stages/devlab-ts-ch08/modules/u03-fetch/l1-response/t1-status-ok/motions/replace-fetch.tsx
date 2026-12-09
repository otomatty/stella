// 本文と番号から手元で返事を作り、その返事が fetch の呼び出しに届く流れを示す。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, LINE, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Envelope, useResponseTime } from "./envelope";

const lines = [
  "export {};",
  "globalThis.fetch = async (): Promise<Response> => {",
  '  const body = JSON.stringify({ title: "月の本" });',
  "  return new Response(body, { status: 404 });",
  "};",
  'const url = "https://library.example/books/moon";',
  "const res = await fetch(url);",
  "console.log(res.status, res.ok);",
];

export default function ReplaceFetch({ beats }: MotionProps) {
  const { time, enter } = useResponseTime(beats);
  const delivered = enter(3);
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" aria-hidden="true">
      <CodePane
        x={48}
        y={246}
        width={976}
        time={time}
        lines={lines}
        fontSize={29}
        lit={[2, 3, 1, 6, 7].map((line, i) => ({ at: beats[i].start, lines: [line] }))}
        underlines={[
          { line: 3, text: "new Response", color: BLUE, from: beats[1].start, to: beats[2].start },
          {
            line: 1,
            text: "globalThis.fetch",
            color: VIOLET,
            from: beats[2].start,
            to: beats[3].start,
          },
          { line: 6, text: "fetch(url)", color: VIOLET, from: beats[3].start, to: beats[4].start },
        ]}
      />
      <rect
        x={1110}
        y={168}
        width={690}
        height={610}
        rx={26}
        fill="none"
        stroke={LINE}
        strokeWidth={4}
      />
      <Text x={1455} y={229} size={36}>
        手元で用意する返事
      </Text>
      <Envelope x={1195} y={268 + 98 * delivered} label="Response" />
      <Text x={1455} y={554 + 98 * delivered} size={34} fill={BLUE} opacity={enter(1)}>
        本文と status 404
      </Text>
      <Text x={1455} y={338} size={35} fill={VIOLET} opacity={enter(2) * delivered}>
        差し替えた fetch
      </Text>
      <Text x={1455} y={723} size={40} fill={BLUE} opacity={enter(4)}>
        出力　404 false
      </Text>
    </svg>
  );
}
