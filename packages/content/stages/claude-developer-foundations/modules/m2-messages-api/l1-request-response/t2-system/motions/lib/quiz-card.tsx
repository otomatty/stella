import { colors } from "./objects";
import { Appear } from "./shared";
import { MixedCard } from "./system";

export const QUIZ_CARD = { x: 650, y: 540, scale: 2.5 };

/** 問題の完成形と解答の冒頭で、同じ配置・同じ部品を使う。 */
export function QuizCard({
  amount = 1,
  split = 0,
  roleOpacity = 1 - split,
  titleOpacity = 1 - split,
}: {
  amount?: number;
  split?: number;
  roleOpacity?: number;
  titleOpacity?: number;
}) {
  return (
    <Appear x={QUIZ_CARD.x} y={QUIZ_CARD.y} amount={amount}>
      <text x={-375} y={-260} fontSize={28} fill={colors.ink} opacity={titleOpacity}>
        いまのリクエストの messages
      </text>
      <g transform={`scale(${QUIZ_CARD.scale})`}>
        <MixedCard split={split} highlight={roleOpacity} fontSize={19} roleOpacity={roleOpacity} />
      </g>
    </Appear>
  );
}

export function FieldLabel({ text }: { text: string }) {
  return (
    <g>
      <rect x={-80} y={-22} width={160} height={44} rx={10} fill="white" />
      <text y={8} textAnchor="middle" fontSize={26} fontWeight={600} fill={colors.ink}>
        {text}
      </text>
    </g>
  );
}
