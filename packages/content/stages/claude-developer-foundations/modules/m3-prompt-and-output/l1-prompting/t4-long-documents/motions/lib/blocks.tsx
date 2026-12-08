import { Card, colors } from "./kit";

/** 規約 (青・縦に長い) と質問 (紫)。原点が中心。 */
export const Policy = ({ w = 420, h = 330, title }: { w?: number; h?: number; title?: string }) => (
  <Card
    w={w}
    h={h}
    title={title}
    color={colors.blue}
    size={34}
    lines={["返品の規約", "(三万トークン)"]}
  />
);
export const Question = ({
  w = 420,
  h = 110,
  title,
}: {
  w?: number;
  h?: number;
  title?: string;
}) => (
  <Card w={w} h={h} title={title} color={colors.violet} size={32} lines={["特装本の返送期限は?"]} />
);
export const Frame = ({ w, h, color }: { w: number; h: number; color: string }) => (
  <rect
    x={-w / 2}
    y={-h / 2}
    width={w}
    height={h}
    rx={22}
    fill="none"
    stroke={color}
    strokeWidth={6}
  />
);
