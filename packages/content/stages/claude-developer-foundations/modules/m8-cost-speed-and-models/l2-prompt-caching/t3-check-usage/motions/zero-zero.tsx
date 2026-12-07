// 文と動きの対応 (左に usage の記録、右に前半の長さと最低の長さの棒)
// 0 「別の日の記録では、2 つの値が、どちらも 0 でした。」記録が出て、読み込みと書き込みの行を囲む。
// 1 「どちらも 0 なら、キャッシュされていません。」記録の下に灰色の札「キャッシュされていない」。
// 2 「エラーは返らないので、値を見ないと気づけません。」札の横に緑の枠の「エラーなし」。
// 3 「よくある理由は、使い回す前半が短いことです。」右に前半 (青い棒、300 トークン) が出る。
// 4 「最低の長さは、モデルごとに決まっています。」棒の右にピンクの縦線「最低の長さ」。
// 5 「Claude Sonnet 5.5 では、512 トークンです。」縦線の字が「512 トークン」に替わる。
// 6 「前半が 512 トークンに届かないと、キャッシュされません。」棒と縦線の間をピンクの枠で囲む。
import { GREEN } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Focus, Tile } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { cardHeight, UsageCard } from "./lib/usage";

const CARD = { x: 80, y: 220, w: 790 };
const BAR = { x: 1000, y: 560, h: 90, per: 1.5 };

export default function ZeroZero({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 2.6, 3.4, 3.2, 3.0, 3.0, 3.6]);
  const limitX = BAR.x + 512 * BAR.per;
  const barW = 300 * BAR.per;
  const both = progress(at(0), 0.8, 0.3) * (1 - progress(at(1), 0, 0.3));
  const gap = progress(at(6), 0, 0.4);
  return (
    <Stage>
      <UsageCard
        {...CARD}
        values={["0", "0", "330"]}
        card={progress(at(0), 0.1, 0.5)}
        rows={[0, 1, 2].map(() => progress(at(0), 0.3, 0.4))}
        focus={[both, both, 0]}
      />
      <Tile
        x={CARD.x + 260}
        y={CARD.y + cardHeight + 90}
        w={480}
        h={90}
        fill={colors.gray}
        lines={["キャッシュされていない"]}
        font={32}
        color={colors.ink}
        amount={progress(at(1), 0.2, 0.4)}
      />
      <Appear x={CARD.x + 700} y={CARD.y + cardHeight + 90} amount={progress(at(2), 0.2, 0.5)}>
        <rect
          x={-100}
          y={-45}
          width={200}
          height={90}
          rx={16}
          fill="white"
          stroke={GREEN}
          strokeWidth={6}
        />
        <text y={12} textAnchor="middle" fontSize={30} fontWeight={600} fill={GREEN}>
          エラーなし
        </text>
      </Appear>
      <Appear x={0} y={0} amount={progress(at(3), 0, 0.4)}>
        <text x={BAR.x} y={BAR.y - 40} fontSize={30} fontWeight={600} fill={colors.ink}>
          使い回す前半
        </text>
      </Appear>
      <Tile
        x={BAR.x + barW / 2}
        y={BAR.y + BAR.h / 2}
        w={barW}
        h={BAR.h}
        fill={colors.fixed}
        lines={["300 トークン"]}
        font={30}
        amount={progress(at(3), 0.2, 0.5)}
      />
      <Appear x={0} y={0} amount={progress(at(4), 0.1, 0.4)}>
        <rect
          x={limitX - 4}
          y={BAR.y - 30}
          width={8}
          height={BAR.h + 60}
          rx={4}
          fill={colors.accent}
        />
        <text
          x={limitX}
          y={BAR.y + BAR.h + 80}
          textAnchor="middle"
          fontSize={30}
          fontWeight={600}
          fill={colors.accent}
        >
          {progress(at(5), 0.1, 0.3) > 0.5 ? "512 トークン" : "最低の長さ"}
        </text>
      </Appear>
      <Focus
        x={BAR.x + barW + 10}
        y={BAR.y}
        width={limitX - BAR.x - barW - 24}
        height={BAR.h}
        amount={gap}
        dashed
        radius={16}
      />
    </Stage>
  );
}
