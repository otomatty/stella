import { Browser, Card, colors } from "./parts";

/** 確認の問題と答えで共通の、左側の状況の図。x=100..1020。 */
export function CaseView({
  tabs = 1,
  mixed = 1,
  fixedView = 0,
}: {
  tabs?: number;
  mixed?: number;
  fixedView?: number;
}) {
  return (
    <g>
      <Card
        x={560}
        y={230}
        w={880}
        font={34}
        color={colors.ink}
        lines={["利用者 U24 が、2 つのタブを開いている"]}
        amount={tabs}
      />
      <Browser x={330} y={560} w={440} h={420} title="返品の相談" amount={tabs}>
        <Card
          x={0}
          y={-20}
          w={340}
          font={28}
          color={colors.user}
          lines={["会話 ID: return"]}
          mono
          amount={tabs}
        />
      </Browser>
      <Browser x={790} y={560} w={440} h={420} title="領収書の再発行" amount={tabs}>
        <Card
          x={0}
          y={-20}
          w={340}
          font={28}
          color={colors.system}
          lines={["会話 ID: receipt"]}
          mono
          amount={tabs}
        />
      </Browser>
      <Card
        x={560}
        y={880}
        w={880}
        font={32}
        color={colors.accent}
        lines={[
          fixedView > 0.5 ? "返品のタブには、返品の発言だけ" : "返品のタブに、領収書の話が混ざる",
        ]}
        amount={mixed}
      />
    </g>
  );
}
