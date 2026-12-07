// 文と動きの対応 (左にコード、右に 2 本の図。上が stdio、下が HTTP)
// 動画の文の番号。V1 は term の文で、部品の beats には入らない。以下は部品の beats の番号。
// 0 V0 「1 行目は、手元で試したつなぎ方です。」0・1 行目を明るくし、stdio の下線 (青)。上の図にアプリが 1 つ、中に青いサーバーの札。
// (V1 term「stdio」)
// 1 V2 「アプリが、サーバーを自分の子プロセスとして起動します。」青い札をピンクの枠で囲む。
// 2 V3 「3 行目は、別の場所で動かすつなぎ方です。」2・3 行目を明るくし、下の図にアプリが 1 つと紫のサーバー。矢印で結ぶ。
// 3 V4 「このつなぎ方は、Streamable HTTP と呼ばれます。」2 行目の http に紫の下線。
// 4 V5 「サーバーは、アプリとは別のプロセスで動きます。」紫のサーバーをピンクの枠で囲む。
// 5 V6 「窓口の端末が、3 台になります。」上下とも、アプリが 3 つになる。
// 6 V7 「stdio では、端末ごとにサーバーが起動します。」上の図の 3 つの青い札をピンクの枠で囲む。
// 7 V8 「HTTP では、3 台とも同じサーバーにつながります。」下の図の紫のサーバーを囲み、3 本の矢印をそのまま見せる。
//
// 主な矩形 [x, y, 幅, 高さ]: コード [40,330,976,260]、上の図 [1060,215,820,290]、下の図 [1060,620,820,290]。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Arrow, colors, MONO, progress, Stage, useBeats, useSeconds } from "./lib/kit";
import { Block } from "./lib/parts";

const LINES = [
  "claude mcp add --transport stdio orders \\",
  "  -- node ./orders.mjs",
  "claude mcp add --transport http orders \\",
  "  https://orders.example.com/mcp",
];
const A_ROWS = [235, 335, 435] as const;
const B_ROWS = [640, 740, 840] as const;
const APP_X = 1060;
const SERVER = { x: 1560, y: 700, w: 300, h: 120 };

function App({
  x,
  y,
  amount,
  child = 0,
  focus = 0,
}: {
  x: number;
  y: number;
  amount: number;
  child?: number;
  focus?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect
        width={380}
        height={84}
        rx={16}
        fill={colors.soft}
        stroke={colors.gray}
        strokeWidth={4}
      />
      <text x={24} y={54} fontSize={30} fontWeight={600} fill={colors.ink}>
        アプリ
      </text>
      <g opacity={child}>
        <rect x={150} y={16} width={210} height={52} rx={12} fill={colors.stdio} />
        <text x={255} y={52} textAnchor="middle" fontSize={26} fontWeight={600} fill="white">
          子プロセス
        </text>
        <rect
          x={144}
          y={10}
          width={222}
          height={64}
          rx={16}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
          opacity={focus}
        />
      </g>
    </Appear>
  );
}

export default function Compare({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const more = (i: number) => progress(at(5), 0.15 * i, 0.4);
  const childFocus = progress(at(1), 0, 0.3) * (1 - progress(at(2), 0, 0.3));
  const childFocus3 = progress(at(6), 0, 0.3) * (1 - progress(at(7), 0, 0.3));
  const serverFocus =
    progress(at(4), 0, 0.3) * (1 - progress(at(5), 0, 0.3)) + progress(at(7), 0, 0.3);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={330}
        width={976}
        time={time}
        fontSize={34}
        lit={[
          { at: beats[0].start, lines: [0, 1] },
          { at: beats[2].start, lines: [2, 3] },
        ]}
        underlines={[
          { line: 0, text: "stdio", color: colors.stdio, from: beats[0].start },
          { line: 2, text: "http", color: colors.http, from: beats[3].start },
        ]}
      />
      <Appear amount={progress(at(0), 0, 0.4)}>
        <text
          x={APP_X}
          y={190}
          fontSize={34}
          fontFamily={MONO}
          fontWeight={700}
          fill={colors.stdio}
        >
          stdio
        </text>
      </Appear>
      <Appear amount={progress(at(2), 0, 0.4)}>
        <text x={APP_X} y={595} fontSize={34} fontFamily={MONO} fontWeight={700} fill={colors.http}>
          HTTP
        </text>
      </Appear>
      {A_ROWS.map((y, i) => (
        <App
          key={y}
          x={APP_X}
          y={y}
          amount={i === 0 ? progress(at(0), 0.1, 0.4) : more(i)}
          child={1}
          focus={Math.max(i === 0 ? childFocus : 0, childFocus3)}
        />
      ))}
      {B_ROWS.map((y, i) => (
        <g key={y}>
          <App x={APP_X} y={y} amount={i === 0 ? progress(at(2), 0.1, 0.4) : more(i)} />
          <Arrow
            from={{ x: APP_X + 392, y: y + 42 }}
            to={{ x: SERVER.x - 14, y: SERVER.y + 60 + (i - 1) * 24 }}
            color={colors.http}
            amount={i === 0 ? progress(at(2), 0.4, 0.5) : more(i)}
          />
        </g>
      ))}
      <Block
        x={SERVER.x}
        y={SERVER.y}
        w={SERVER.w}
        h={SERVER.h}
        fill={colors.http}
        text="サーバー"
        sub="URL で待つ"
        amount={progress(at(2), 0.2, 0.4)}
        focus={serverFocus}
      />
    </Stage>
  );
}
