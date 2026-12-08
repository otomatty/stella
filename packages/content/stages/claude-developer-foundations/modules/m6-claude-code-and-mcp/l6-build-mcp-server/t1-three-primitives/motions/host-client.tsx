// 文と動きの対応 (アプリ・クライアント・サーバーのつながり。図だけの場面)
// 動画の文の番号。V1 は term の文で、部品の beats には入らない。以下は部品の beats の番号。
// 0 V0 「Claude を使うアプリが、サーバーにつなぎます。」アプリの枠と Claude、右に注文サポートのサーバーが出る。
// (V1 term「MCP ホスト」)
// 1 V2 「ホストは、サーバーごとに、クライアントを作ります。」枠の名前が MCP ホストに替わり、クライアントが 2 つ、サーバーが 2 つになる。
// 2 V3 「クライアントは、1 つのサーバーとだけ話します。」注文サポートの側の 1 組をピンクの枠で囲む。
// 3 V4 「ツールもリソースもプロンプトも、このクライアントを通ります。」青・紫・橙の点がサーバーからクライアントへ順に進む。
//
// 主な矩形 [x, y, 幅, 高さ]: アプリの枠 [100,190,900,640]、クライアント [520,300,360,110]・[520,600,360,110]、サーバー [1320,300,480,110]・[1320,600,480,110]。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Arrow, Claude, colors, progress, Stage, useBeats } from "./lib/kit";

const CLIENT_X = 520;
const SERVER_X = 1320;
const ROWS = [355, 655] as const;

function Box({
  x,
  y,
  w,
  fill,
  text,
  amount,
  font = 32,
  color = "white",
}: {
  x: number;
  y: number;
  w: number;
  fill: string;
  text: string;
  amount: number;
  font?: number;
  color?: string;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect width={w} height={110} rx={20} fill={fill} />
      <text x={w / 2} y={69} textAnchor="middle" fontSize={font} fontWeight={600} fill={color}>
        {text}
      </text>
    </Appear>
  );
}

export default function HostClient({ beats }: MotionProps) {
  const at = useBeats(beats);
  const frame = progress(at(0), 0, 0.4);
  const second = progress(at(1), 0.5, 0.4);
  const renamed = progress(at(1), 0, 0.3);
  const pair = progress(at(2), 0, 0.3) * (1 - progress(at(3), 0, 0.3));
  return (
    <Stage>
      <Appear amount={frame}>
        <rect
          x={100}
          y={190}
          width={900}
          height={640}
          rx={32}
          fill="none"
          stroke={colors.muted}
          strokeWidth={6}
        />
        <text
          x={140}
          y={252}
          fontSize={34}
          fontWeight={700}
          fill={colors.muted}
          opacity={1 - renamed}
        >
          Claude を使うアプリ
        </text>
        <text x={140} y={252} fontSize={34} fontWeight={700} fill={colors.muted} opacity={renamed}>
          MCP ホスト
        </text>
        <g transform="translate(270 560)">
          <Claude size={230} />
        </g>
      </Appear>
      <Box
        x={SERVER_X}
        y={ROWS[0] - 55}
        w={480}
        fill={colors.ink}
        text="注文サポートのサーバー"
        amount={progress(at(0), 0.3, 0.4)}
      />
      <Box
        x={SERVER_X}
        y={ROWS[1] - 55}
        w={480}
        fill="#8E8E99"
        text="別のサーバー"
        amount={second}
      />
      <Box
        x={CLIENT_X}
        y={ROWS[0] - 55}
        w={360}
        fill={colors.muted}
        text="MCP クライアント"
        amount={progress(at(1), 0, 0.4)}
      />
      <Box
        x={CLIENT_X}
        y={ROWS[1] - 55}
        w={360}
        fill={colors.muted}
        text="MCP クライアント"
        amount={second}
      />
      <Arrow
        from={{ x: 400, y: 520 }}
        to={{ x: CLIENT_X - 12, y: ROWS[0] + 20 }}
        color={colors.gray}
        amount={progress(at(1), 0.2, 0.4)}
      />
      <Arrow
        from={{ x: 400, y: 590 }}
        to={{ x: CLIENT_X - 12, y: ROWS[1] - 20 }}
        color={colors.gray}
        amount={second}
      />
      <Arrow
        from={{ x: CLIENT_X + 380, y: ROWS[0] }}
        to={{ x: SERVER_X - 14, y: ROWS[0] }}
        color={colors.ink}
        amount={progress(at(1), 0.3, 0.4)}
      />
      <Arrow
        from={{ x: CLIENT_X + 380, y: ROWS[1] }}
        to={{ x: SERVER_X - 14, y: ROWS[1] }}
        color={colors.muted}
        amount={second}
      />
      <rect
        x={CLIENT_X - 16}
        y={ROWS[0] - 71}
        width={1320 + 480 - CLIENT_X + 32}
        height={142}
        rx={24}
        fill="none"
        stroke={colors.accent}
        strokeWidth={5}
        opacity={pair}
      />
      {[colors.tool, colors.resource, colors.prompt].map((color, i) => {
        const p = progress(at(3), i * 0.45, 0.9);
        return (
          <circle
            key={color}
            cx={SERVER_X - 30 - (SERVER_X - 30 - 940) * p}
            cy={ROWS[0] - 34}
            r={16}
            fill={color}
            opacity={p > 0 && p < 1 ? 1 : 0}
          />
        );
      })}
    </Stage>
  );
}
