// 文と動きの対応 (左にリクエスト、右に応答)
// (用語「pause_turn」の文は共通処理が重ねて出すので、この部品の beats には入らない。以降の番号は beats の添字)
// 0 「最初の messages には、お客様の質問が 1 件だけ入っています。」user の札 1 枚。矢印が伸びて応答の札が出る。
// 1 「返ってきた応答には、stop_reason という欄があります。」stop_reason の行にピンクの枠。
//   (用語「pause_turn」)
// 2 「サーバー側の繰り返しが上限に届くと、この値で返ります。」「繰り返しが上限」の札が stop_reason の行を指す。
// 3 「末尾には、結果がまだ無い検索の呼び出しが残ることがあります。」server_tool_use の行にピンクの枠と「結果なし」の札。
// 4 「つまり、この応答は完了ではなく、途中の状態です。」「完了」の札に赤い✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { MsgCard } from "./lib/cards";
import { Arrow, colors, Cross, Pill, Sheet } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

const rows = [
  { text: "content: [" },
  { text: "  text: 調べます" },
  { text: "  server_tool_use: web_search" },
  { text: "]" },
  { text: 'stop_reason: "pause_turn"' },
];

export default function FirstRequest({ beats }: MotionProps) {
  const at = useBeats(beats, [4.6, 3.2, 3.8, 4.4, 3.8]);
  return (
    <Stage>
      <text
        x={430}
        y={380}
        textAnchor="middle"
        fontSize={32}
        fill={colors.ink}
        opacity={progress(at(0), 0, 0.4)}
      >
        最初のリクエスト
      </text>
      <MsgCard
        x={100}
        y={410}
        who="user"
        text="取り寄せできますか"
        width={660}
        amount={progress(at(0), 0.2, 0.5)}
      />
      <Arrow
        from={{ x: 780, y: 454 }}
        to={{ x: 980, y: 454 }}
        color={colors.user}
        draw={progress(at(0), 1.4, 0.6)}
      />
      <Sheet
        x={1000}
        y={350}
        width={820}
        title="返ってきた応答"
        rows={rows}
        amount={progress(at(0), 2.0, 0.5)}
        rowFrame={4}
        frame={progress(at(1), 0.3, 0.4) * (1 - progress(at(3), 0, 0.3))}
      >
        <rect
          x={12}
          y={18 + 51 * 2 + 2}
          width={796}
          height={47}
          rx={10}
          fill="none"
          stroke={colors.accent}
          strokeWidth={4}
          opacity={progress(at(3), 0.3, 0.4) * (1 - progress(at(4), 0, 0.3))}
        />
      </Sheet>
      <Pill
        x={1330}
        y={720}
        text="サーバー側の繰り返しが上限"
        color={colors.assistant}
        font={30}
        amount={progress(at(2), 0.3, 0.5)}
        opacity={1 - progress(at(3), 0, 0.3)}
      />
      <g opacity={1 - progress(at(3), 0, 0.3)}>
        <Arrow
          from={{ x: 1330, y: 680 }}
          to={{ x: 1330, y: 640 }}
          color={colors.assistant}
          draw={progress(at(2), 0.6, 0.4)}
        />
      </g>
      <Pill
        x={1700}
        y={496}
        text="結果なし"
        color={colors.accent}
        font={30}
        amount={progress(at(3), 0.5, 0.4)}
      />
      <Pill
        x={430}
        y={700}
        text="完了"
        color={colors.gray}
        font={36}
        amount={progress(at(4), 0, 0.4)}
      />
      <Cross x={430} y={700} size={50} amount={progress(at(4), 0.5, 0.4)} />
    </Stage>
  );
}
