import { colors, progress } from "./shared";

const attempts = [
  { number: 1, x: 0 },
  { number: 2, x: 320 },
  { number: 3, x: 680 },
];

/** retry と answer で、最初の送信と 2 回の送り直しを同じ並びで示す。 */
export function Attempts({
  firstTime = -Infinity,
  retryTime = -Infinity,
  waits = 0,
  hideLastResult = false,
  bracket = 0,
}: {
  firstTime?: number;
  retryTime?: number;
  waits?: number;
  hideLastResult?: boolean;
  bracket?: number;
}) {
  return (
    <svg width={960} height={340} viewBox="0 -90 960 340" style={{ overflow: "visible" }}>
      <g fill="none" stroke={colors.ink} strokeWidth={3}>
        <path d="M 0 230 H 950 M 938 222 L 950 230 L 938 238" />
      </g>
      <text x={905} y={218} fontSize={24} fill={colors.ink}>
        時間
      </text>
      <g opacity={bracket} stroke={colors.sdk} fill="none" strokeWidth={3}>
        <path d="M 330 -25 V -45 H 925 V -25" />
      </g>
      <text x={370} y={-62} fontSize={30} fill={colors.sdk} opacity={bracket}>
        SDK が送り直す (2 回まで)
      </text>
      {attempts.map(({ number, x }) => {
        const time = number === 1 ? firstTime : retryTime - (number === 2 ? 0 : 1.6);
        const sent = progress(time, 0, 0.55);
        const result = hideLastResult && number === 3 ? 0 : progress(time, 0.7, 0.45);
        const good = number === 3;
        const resultColor = good ? colors.success : colors.error;
        return (
          <g key={number} transform={`translate(${x} 0)`} opacity={sent}>
            <text x={26} y={8} fontSize={32} fill={colors.ink}>
              {number} 回目
            </text>
            <text x={168} y={57} fontSize={25} fill={colors.ink}>
              API
            </text>
            <path
              d="M 10 80 H 215 M 203 72 L 215 80 L 203 88"
              fill="none"
              stroke={colors.sdk}
              strokeWidth={3}
            />
            <rect x={10 + 178 * sent} y={69} width={22} height={22} rx={3} fill={colors.request} />
            <g opacity={result} stroke={resultColor} strokeWidth={3} fill="none">
              <path d="M 215 126 H 10 M 22 118 L 10 126 L 22 134" />
            </g>
            <text x={26} y={181} fontSize={30} fill={resultColor} opacity={result}>
              {good ? "✓ 応答" : "× エラー"}
            </text>
            <path d="M 80 200 V 230" stroke={colors.ink} strokeWidth={3} />
          </g>
        );
      })}
      <g opacity={waits} fill={colors.sdk} fontSize={23} stroke={colors.sdk}>
        <path d="M 235 226 V 234 M 235 230 H 300 M 300 226 V 234" strokeWidth={5} />
        <path d="M 555 226 V 234 M 555 230 H 665 M 665 226 V 234" strokeWidth={5} />
        <text x={242} y={208} stroke="none">
          待つ
        </text>
        <text x={585} y={208} stroke="none">
          待つ
        </text>
      </g>
    </svg>
  );
}
