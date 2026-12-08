// 文と動きの対応 (場面 → やりたいこと → 問い。1 つの絵で見せる)
// 0 「注文照会のサーバーを、離れた場所で動かします。」右に注文照会サーバーの札と、「離れた場所」の枠。
// 1 「受付アプリは、トークンを付けてリクエストを送ります。」左に受付アプリ。橙のトークンの札が付き、サーバーへ矢印。
// 2 「許可された人のトークンだけを、通したいと思います。」トークンの札をピンクの枠で囲み、サーバーの札に緑の ○。
// 3 「サーバーは、何を確かめればよいでしょうか。」サーバーの札の横に疑問の印。
//
// 主な矩形 [x, y, 幅, 高さ]: 受付アプリ [180,420,360,140]、トークン [230,610,260,90]、サーバー [1180,380,420,240]。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Arrow, colors, progress, Stage, Tag, useBeats } from "./lib/kit";
import { ServerBox, Verdict } from "./lib/parts";

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats);
  const pick = progress(at(2), 0, 0.3) * (1 - progress(at(3), 0, 0.3));
  return (
    <Stage>
      <Appear amount={progress(at(0), 0, 0.4)}>
        <rect
          x={1080}
          y={260}
          width={640}
          height={480}
          rx={32}
          fill="none"
          stroke={colors.gray}
          strokeWidth={6}
          strokeDasharray="22 16"
        />
        <text x={1120} y={320} fontSize={34} fontWeight={700} fill={colors.muted}>
          離れた場所
        </text>
      </Appear>
      <ServerBox x={1290} y={400} amount={progress(at(0), 0.2, 0.4)} />
      <Appear x={180} y={420} amount={progress(at(1), 0, 0.4)}>
        <rect width={360} height={140} rx={20} fill={colors.muted} />
        <rect x={20} y={20} width={320} height={100} rx={8} fill="white" />
        <text x={180} y={84} textAnchor="middle" fontSize={36} fontWeight={700} fill={colors.ink}>
          受付アプリ
        </text>
      </Appear>
      <Tag
        x={360}
        y={650}
        w={260}
        fill={colors.token}
        text="トークン"
        amount={progress(at(1), 0.3, 0.4)}
        focus={pick}
      />
      <Arrow
        from={{ x: 570, y: 500 }}
        to={{ x: 1270, y: 500 }}
        color={colors.token}
        amount={progress(at(1), 0.6, 0.6)}
      />
      <Verdict ok x={1640} y={450} amount={progress(at(2), 0.2, 0.3)} />
      <Appear x={1640} y={560} amount={progress(at(3), 0, 0.4)}>
        <circle r={30} fill="white" stroke={colors.accent} strokeWidth={5} />
        <text y={12} textAnchor="middle" fontSize={38} fontWeight={700} fill={colors.accent}>
          ?
        </text>
      </Appear>
    </Stage>
  );
}
