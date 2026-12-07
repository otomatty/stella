// 文と動きの対応 (左にコード、右に送った順と結果の順。コードの枠は [24,350,976,~211])
// 0 「結果は、送った順に並ぶとは限りません。」右に「送った順」の ticket-1・2・3 と、「結果の順」の ticket-3・1・2 が出る。
// 1 「たとえば、ticket-3 の結果が、最初に届きます。」結果の 1 枚目 (ticket-3) がピンクの枠で光る。
// 2 「コードでは、custom_id をキーにして、結果を保存します。」コードの 3 行目を明るくし、custom_id に青の下線。
// 3 「これで、順番が違っても、元の問い合わせに結び付きます。」同じ ticket どうしを結ぶ青い線が 3 本出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 送った順 [1100,330,240,~330]、結果の順 [1600,330,240,~330]
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Caption, colors, Ticket } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "const byId = new Map();",
  "for await (const item of results) {",
  "  byId.set(item.custom_id, item.result);",
  "}",
];
const ROWS = [450, 600, 750];
const sent = [1, 2, 3];
const got = [3, 1, 2];

export default function Match({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.4, 3.6, 4.4, 4.4]);
  const link = progress(at(3), 0, 0.6);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={400}
        width={976}
        fontSize={32}
        time={time}
        lit={[{ at: beats[2].start, lines: [2] }]}
        underlines={[{ line: 2, text: "custom_id", color: colors.blue, from: beats[2].start }]}
      />
      <Appear x={1200} y={0} amount={progress(at(0), 0, 0.5)}>
        <Caption x={0} y={340} size={34}>
          送った順
        </Caption>
        {sent.map((n, i) => (
          <g key={n} transform={`translate(0 ${ROWS[i]})`}>
            <Ticket label={`ticket-${n}`} color={colors.blue} width={250} height={88} font={30} />
          </g>
        ))}
      </Appear>
      <Appear x={1660} y={0} amount={progress(at(0), 0.4, 0.5)}>
        <Caption x={0} y={340} size={34}>
          結果の順
        </Caption>
        {got.map((n, i) => (
          <g key={n} transform={`translate(0 ${ROWS[i]})`}>
            <Ticket label={`ticket-${n}`} color={colors.blue} width={250} height={88} font={30} />
          </g>
        ))}
        <rect
          x={-140}
          y={ROWS[0] - 58}
          width={280}
          height={116}
          rx={18}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
          opacity={progress(at(1), 0, 0.3) * (1 - progress(at(2), 0, 0.3))}
        />
      </Appear>
      <g opacity={link}>
        {sent.map((n, i) => {
          const j = got.indexOf(n);
          return (
            <path
              key={n}
              d={`M 1330 ${ROWS[i]} L 1530 ${ROWS[j]}`}
              stroke={colors.blue}
              strokeWidth={6}
              strokeLinecap="round"
            />
          );
        })}
      </g>
    </Stage>
  );
}
