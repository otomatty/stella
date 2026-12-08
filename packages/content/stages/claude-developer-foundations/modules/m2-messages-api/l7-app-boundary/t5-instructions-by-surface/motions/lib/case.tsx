import { Card, colors, Mark } from "./parts";

/** 確認の問題と答えで共通の、左側の状況の図。x=100..1020。 */
export function CaseView({
  code = 1,
  app = 1,
  fixedApp = 0,
}: {
  code?: number;
  app?: number;
  fixedApp?: number;
}) {
  return (
    <g>
      <Card
        x={560}
        y={330}
        w={880}
        font={34}
        color={colors.system}
        label="Claude Code (CLAUDE.md の決まり)"
        lines={["連絡文は 3 行以内にまとまる"]}
        amount={code}
      />
      <Mark x={1060} y={330} ok amount={code} size={26} />
      <Card
        x={560}
        y={650}
        w={880}
        font={34}
        color={colors.user}
        label="自作アプリ"
        lines={["連絡文が 3 行を超える"]}
        amount={app}
        opacity={1 - fixedApp}
      />
      <Mark x={1060} y={650} ok={false} amount={app * (1 - fixedApp)} size={26} />
      <Card
        x={560}
        y={650}
        w={880}
        font={34}
        color={colors.user}
        label="system に決まりを入れた自作アプリ"
        lines={["連絡文は 3 行以内にまとまる"]}
        amount={fixedApp}
      />
      <Mark x={1060} y={650} ok amount={fixedApp} size={26} />
    </g>
  );
}
