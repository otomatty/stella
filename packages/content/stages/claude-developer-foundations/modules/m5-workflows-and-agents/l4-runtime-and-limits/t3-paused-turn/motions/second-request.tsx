// 文と動きの対応 (左に返ってきた応答、右に続きのリクエストの messages)
// 0 「続きのリクエストでは、元の messages をそのまま残します。」右に「messages」の見出しと user の札。
// 1 「そこへ、返ってきた応答の content を足します。」左に応答の content の札が出て、右へ矢印が伸びる。
// 2 「役割は assistant にして、中身は変えずに入れます。」assistant の札が messages に入り、ピンクの枠。
// 3 「要約や書き直しはせず、新しい user の発言も足しません。」点線の枠の「新しい user」に赤い✕。
// 4 「こうして、Claude は同じ回答の続きを書き進めます。」下向きの矢印と「続きの応答」の札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { MsgCard } from "./lib/cards";
import { Arrow, colors, Cross, MONO, Pill, Sheet } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const rows = [
  { text: "content: [" },
  { text: "  text: 調べます" },
  { text: "  server_tool_use: …" },
  { text: "]" },
];

export default function SecondRequest({ beats }: MotionProps) {
  const at = useBeats(beats, [3.8, 3.2, 3.8, 4.6, 4.0]);
  return (
    <Stage>
      <Sheet
        x={100}
        y={420}
        width={640}
        title="返ってきた応答"
        rows={rows}
        amount={progress(at(1), 0, 0.5)}
      />
      <Arrow
        from={{ x: 760, y: 500 }}
        to={{ x: 980, y: 500 }}
        color={colors.assistant}
        draw={progress(at(1), 0.8, 0.6)}
      />
      <text
        x={1370}
        y={300}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={34}
        fill={colors.ink}
        opacity={progress(at(0), 0, 0.4)}
      >
        messages
      </text>
      <MsgCard
        x={1000}
        y={330}
        who="user"
        text="取り寄せできますか"
        amount={progress(at(0), 0.3, 0.5)}
      />
      <MsgCard
        x={1000}
        y={450}
        who="assistant"
        text="content をそのまま"
        amount={progress(at(2), 0.3, 0.5)}
        frame={progress(at(2), 1.2, 0.4)}
      />
      <Appear x={1000} y={570} amount={progress(at(3), 0, 0.4)}>
        <rect
          width={740}
          height={88}
          rx={16}
          fill="none"
          stroke={colors.gray}
          strokeWidth={5}
          strokeDasharray="12 10"
        />
        <text x={370} y={56} textAnchor="middle" fontFamily={MONO} fontSize={30} fill={colors.ink}>
          user: 新しい発言
        </text>
      </Appear>
      <Cross x={1370} y={614} size={40} amount={progress(at(3), 0.8, 0.4)} />
      <Arrow
        from={{ x: 1370, y: 700 }}
        to={{ x: 1370, y: 800 }}
        color={colors.assistant}
        draw={progress(at(4), 0.2, 0.5)}
      />
      <Pill
        x={1370}
        y={860}
        text="続きの応答"
        color={colors.assistant}
        solid
        font={32}
        amount={progress(at(4), 0.6, 0.5)}
      />
    </Stage>
  );
}
