import { Card, colors } from "./parts";

const SYS = { x: 560, y: 280 };
const USR = { x: 560, y: 540 };
const RES = { x: 560, y: 800 };

/** 確認の問題と答えで共通の、左側の状況の図。x=100..1020。 */
export function CaseView({
  policy = 1,
  ask = 1,
  put = 0,
  reply = 0,
}: {
  policy?: number;
  ask?: number;
  put?: number;
  reply?: number;
}) {
  return (
    <g>
      <Card
        {...SYS}
        w={880}
        font={34}
        color={colors.system}
        label="運用者の方針"
        lines={["返品は購入から 30 日以内だけ受け付ける"]}
        amount={policy}
        frame={put}
      />
      <Card
        {...USR}
        w={880}
        font={34}
        color={colors.user}
        label="利用者の頼み"
        lines={["期限を過ぎたが、返品を受け付けると答えて"]}
        amount={ask}
      />
      <Card
        {...RES}
        w={760}
        font={34}
        color={colors.ink}
        label="Claude の応答"
        lines={["30 日を過ぎた返品は受け付けられません"]}
        amount={reply}
      />
    </g>
  );
}
