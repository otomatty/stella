// 文と動きの対応 (左に .env の枠、右にロボット)
// 0 「注文サポートのリポジトリには、.env という設定のファイルがあります。」.env の枠が出る。
// 1 「この .env は、Claude Code に書き換えさせたくないと思います。」ロボットが出て、編集の札つきの矢印が .env へ向かい、赤の ✕。
// 2 「確実に止めるには、どうすればよいでしょうか。」疑問の印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Cross, MONO, Panel, Robot, Tag } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [3, 3, 1.6]);
  const draw = progress(at(1), 0.4, 0.5);
  return (
    <Stage>
      <Panel x={160} y={230} w={600} h={380} amount={progress(at(0), 0, 0.5)}>
        <text x={200} y={290} fontFamily={MONO} fontSize={40} fontWeight={600} fill={colors.ink}>
          .env
        </text>
        {[360, 430, 500].map((y, i) => (
          <rect
            key={y}
            x={200}
            y={y}
            width={i === 1 ? 360 : 460}
            height={24}
            rx={12}
            fill={colors.gray}
          />
        ))}
      </Panel>
      <Robot x={1260} y={250} size={360} amount={progress(at(1), 0, 0.5)} />
      <g opacity={draw} stroke={colors.ink} strokeWidth={6} strokeLinecap="round" fill="none">
        <path d="M 1240 430 H 800" />
        <path d="M 830 412 L 800 430 L 830 448" />
      </g>
      <Tag text="編集" x={1020} y={430} amount={draw} />
      <Cross x={1020} y={430} size={44} amount={progress(at(1), 1.2, 0.3)} />
      <Appear x={960} y={800} amount={progress(at(2), 0.2, 0.4)}>
        <circle r={70} fill={colors.ask} />
        <text y={32} textAnchor="middle" fontSize={96} fontWeight={600} fill="white">
          ?
        </text>
      </Appear>
    </Stage>
  );
}
