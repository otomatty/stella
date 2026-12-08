import { Arrow, Card, colors, Cross, Label } from "./kit";

/** 左半分。依頼と、使われない Skill。 */
export function Left({
  request = 1,
  skill = 1,
  link = 1,
  cross = 1,
}: {
  request?: number;
  skill?: number;
  link?: number;
  cross?: number;
}) {
  return (
    <g>
      <Card
        x={600}
        y={250}
        w={760}
        h={100}
        lines={["依頼: 月次の返品集計をして"]}
        fill={colors.gray}
        amount={request}
      />
      <Arrow x1={600} y1={310} x2={600} y2={430} amount={link} color={colors.other} />
      <Cross x={600} y={370} amount={cross} />
      <g opacity={skill}>
        <rect
          x={190}
          y={450}
          width={820}
          height={420}
          rx={24}
          fill="none"
          stroke={colors.skill}
          strokeWidth={5}
        />
      </g>
      <Label
        x={230}
        y={500}
        text="返品集計の Skill"
        color={colors.skill}
        amount={skill}
        anchor="start"
      />
      <Card
        x={600}
        y={620}
        w={740}
        h={100}
        lines={["description: 返品集計の手順"]}
        mono
        font={28}
        stroke={colors.skill}
        amount={skill}
      />
      <Card
        x={600}
        y={770}
        w={740}
        h={100}
        lines={["本文: 手順は正しく書けている"]}
        fill={colors.gray}
        amount={skill}
      />
    </g>
  );
}
