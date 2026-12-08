import { Arrow, Card, colors } from "./kit";

export const QUIZ_APPS = [
  { x: 300, lines: ["店舗アプリ"] },
  { x: 600, lines: ["倉庫アプリ"] },
  { x: 900, lines: ["注文サポート"] },
];

export function Left({
  a = [1, 1, 1],
  system = 1,
  link = 1,
}: {
  a?: readonly number[];
  system?: number;
  link?: number;
}) {
  return (
    <g>
      {QUIZ_APPS.map((app, i) => (
        <Card
          key={app.x}
          x={app.x}
          y={350}
          w={250}
          h={100}
          lines={app.lines}
          font={28}
          stroke={colors.skill}
          amount={a[i]}
        />
      ))}
      <Card
        x={600}
        y={780}
        w={460}
        h={110}
        lines={["在庫システム"]}
        fill={colors.gray}
        amount={system}
      />
      {QUIZ_APPS.map((app, i) => (
        <Arrow
          key={app.x}
          x1={app.x}
          y1={410}
          x2={600 + (i - 1) * 120}
          y2={720}
          amount={link}
          color={colors.other}
        />
      ))}
    </g>
  );
}
