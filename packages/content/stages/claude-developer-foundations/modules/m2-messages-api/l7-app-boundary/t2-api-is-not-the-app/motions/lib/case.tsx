import { Card, colors, Mark } from "./parts";

/** 確認の問題と答えで共通の、左側の状況の図。x=100..1020。 */
export function CaseView({
  app = 1,
  mine = 1,
  fixedMine = 0,
}: {
  app?: number;
  mine?: number;
  fixedMine?: number;
}) {
  return (
    <g>
      <Card
        x={560}
        y={320}
        w={880}
        font={34}
        color={colors.user}
        label="claude.ai の連絡文"
        lines={["注文番号 A-1024 の返品の件です"]}
        amount={app}
      />
      <Mark x={1060} y={320} ok amount={app} size={24} />
      <Card
        x={560}
        y={620}
        w={880}
        font={34}
        color={colors.ink}
        label="自作アプリの連絡文"
        lines={["返品の件です"]}
        amount={mine}
        opacity={1 - fixedMine}
      />
      <Mark x={1060} y={620} ok={false} amount={mine * (1 - fixedMine)} size={24} />
      <Card
        x={560}
        y={620}
        w={880}
        font={34}
        color={colors.system}
        label="system に形式を書くと"
        lines={["注文番号 A-1024 の返品の件です"]}
        amount={fixedMine}
        fill="white"
      />
    </g>
  );
}
