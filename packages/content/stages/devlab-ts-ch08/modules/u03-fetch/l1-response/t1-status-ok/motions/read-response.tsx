// catch に進むという予想から実行結果へ切り替え、返事の二つの札を読む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, LINE, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Envelope, useResponseTime } from "./envelope";

const lines = [
  'const url = "https://library.example/books/moon";',
  "try {",
  "  const res = await fetch(url);",
  "  console.log(res.status, res.ok);",
  "} catch {",
  '  console.log("問い合わせに失敗しました");',
  "}",
];

export default function ReadResponse({ beats }: MotionProps) {
  const { time, enter } = useResponseTime(beats);
  const result = enter(2);
  // 用語「Response」の文はオーバーレイに渡るため、motion の添字 4 は status の文。
  const named = enter(4);
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" aria-hidden="true">
      <CodePane
        x={48}
        y={253}
        width={976}
        time={time}
        lines={lines}
        lit={[2, 4, 3, 2, 3, 3, 3].map((line, i) => ({ at: beats[i].start, lines: [line] }))}
        underlines={[
          { line: 2, text: "fetch", color: BLUE, from: beats[0].start, to: beats[1].start },
          { line: 4, text: "catch", color: VIOLET, from: beats[1].start, to: beats[2].start },
          { line: 2, text: "res", color: BLUE, from: beats[3].start, to: beats[4].start },
          { line: 3, text: "status", color: BLUE, from: beats[4].start, to: beats[5].start },
          { line: 3, text: "ok", color: VIOLET, from: beats[5].start },
        ]}
      />
      <Envelope x={1195} y={178} label="返事" opacity={1 - named} />
      <Envelope x={1195} y={178} label="Response" opacity={named} />
      <Text x={1455} y={493} size={39} fill={VIOLET} opacity={enter(1) * (1 - result)}>
        404 なら catch？
      </Text>
      <g opacity={enter(4)}>
        <rect
          x={1135}
          y={440}
          width={300}
          height={99}
          rx={16}
          fill="#f5f8ff"
          stroke={BLUE}
          strokeWidth={3}
        />
        <Text x={1285} y={505} size={37} fill={BLUE}>
          status　404
        </Text>
      </g>
      <g opacity={enter(5)}>
        <rect
          x={1475}
          y={440}
          width={300}
          height={99}
          rx={16}
          fill="#faf6ff"
          stroke={VIOLET}
          strokeWidth={3}
        />
        <Text x={1625} y={505} size={37} fill={VIOLET}>
          ok　false
        </Text>
      </g>
      <g opacity={result}>
        <rect
          x={1195}
          y={594}
          width={520}
          height={116}
          rx={16}
          fill="#fff"
          stroke={LINE}
          strokeWidth={3}
        />
        <Text x={1322} y={667} size={34}>
          出力
        </Text>
        <Text x={1425} y={667} size={45} fill={BLUE}>
          404
        </Text>
        <Text x={1555} y={667} size={45} fill={VIOLET}>
          false
        </Text>
      </g>
    </svg>
  );
}
