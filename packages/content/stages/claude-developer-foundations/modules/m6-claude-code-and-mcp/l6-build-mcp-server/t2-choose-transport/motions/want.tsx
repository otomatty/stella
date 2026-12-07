// 文と動きの対応 (場面 → やりたいこと → 問い。1 つの絵で見せる)
// 0 「注文照会のサーバーが、開発端末で動いています。」左に開発端末の枠と、中に注文照会サーバーの札。
// 1 「Claude Code からは、もう使えています。」枠の中に Claude Code の札とつなぐ線、緑の ○。
// 2 「窓口の 3 台の端末からも、同じサーバーを使いたいと思います。」右に端末が 3 台出て、サーバーから灰色の矢印が伸びる。
// 3 「どうつなげばよいでしょうか。」矢印の真ん中に疑問の印。
//
// 主な矩形 [x, y, 幅, 高さ]: 開発端末の枠 [100,230,620,520]、端末 [1160,*,300,90]。
import { GREEN } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Arrow, colors, progress, Stage, useBeats } from "./lib/kit";
import { Block, Terminal } from "./lib/parts";

const ROWS = [300, 480, 660] as const;

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Appear amount={progress(at(0), 0, 0.4)}>
        <rect
          x={100}
          y={230}
          width={620}
          height={520}
          rx={32}
          fill="none"
          stroke={colors.muted}
          strokeWidth={6}
        />
        <text x={140} y={290} fontSize={34} fontWeight={700} fill={colors.muted}>
          開発端末
        </text>
      </Appear>
      <Block
        x={170}
        y={560}
        w={480}
        h={110}
        fill={colors.ink}
        text="注文照会サーバー"
        amount={progress(at(0), 0.2, 0.4)}
      />
      <Block
        x={170}
        y={350}
        w={480}
        h={110}
        fill={colors.muted}
        text="Claude Code"
        amount={progress(at(1), 0, 0.4)}
      />
      <Arrow
        from={{ x: 410, y: 466 }}
        to={{ x: 410, y: 554 }}
        color={colors.ink}
        amount={progress(at(1), 0.3, 0.4)}
      />
      <Appear x={650} y={450} amount={progress(at(1), 0.6, 0.3)}>
        <circle r={24} fill="white" stroke={GREEN} strokeWidth={5} />
      </Appear>
      {ROWS.map((y, i) => (
        <g key={y}>
          <Terminal x={1160} y={y} label="窓口の端末" amount={progress(at(2), i * 0.3, 0.4)} />
          <Arrow
            from={{ x: 700, y: 640 }}
            to={{ x: 1140, y: y + 45 }}
            color={colors.gray}
            amount={progress(at(2), 0.9 + i * 0.1, 0.5)}
          />
        </g>
      ))}
      <Appear x={920} y={582} amount={progress(at(3), 0, 0.4)}>
        <circle r={30} fill="white" stroke={colors.accent} strokeWidth={5} />
        <text y={12} textAnchor="middle" fontSize={38} fontWeight={700} fill={colors.accent}>
          ?
        </text>
      </Appear>
    </Stage>
  );
}
