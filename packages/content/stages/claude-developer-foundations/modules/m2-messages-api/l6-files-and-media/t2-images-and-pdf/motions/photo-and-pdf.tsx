// 文と動きの対応 (左に利用者、中央に写真と PDF、右に Claude)
// 0 「利用者が、届いた商品の写真と、納品書の PDF を持っています。」利用者が出て、写真 (青い枠) と PDF (紫の枠) が並ぶ。
// 1 「写真には、箱の傷が写っています。」写真のピンクの傷の線を、ピンクの枠で囲む。
// 2 「納品書には、注文の内容が書かれています。」PDF の本文の線を、ピンクの枠で囲む。
// 3 「この 2 つを、Claude に見せたいと思います。」Claude が出て、写真と PDF から Claude へ矢印。
// 4 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Arrow,
  Art,
  colors,
  PdfSheet,
  PhotoCard,
  progress,
  QuestionMark,
  Stage,
  useBeats,
} from "./lib/kit";
import customer from "../assets/art/customer.png";
import robot from "../assets/art/robot.png";

export default function PhotoAndPdf({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 2.6, 3.0, 3.4, 1.6]);
  const ring1 = progress(at(1), 0.4, 0.4);
  const ring2 = progress(at(2), 0.4, 0.4);
  return (
    <Stage>
      <Appear amount={progress(at(0), 0, 0.5)}>
        <Art src={customer} x={10} y={280} size={640} />
      </Appear>
      <PhotoCard
        x={900}
        y={380}
        scale={1.5}
        label="届いた商品の写真"
        amount={progress(at(0), 1.0, 0.5)}
      />
      <PdfSheet x={900} y={760} scale={1.1} label="納品書" amount={progress(at(0), 1.8, 0.5)} />
      <g opacity={ring1 * (1 - ring2)}>
        <circle
          cx={900}
          cy={380}
          r={78}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
          strokeDasharray="10 8"
        />
      </g>
      <g opacity={ring2}>
        <rect
          x={822}
          y={650}
          width={156}
          height={200}
          rx={14}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
          strokeDasharray="10 8"
        />
      </g>
      <Appear amount={progress(at(3), 0, 0.5)}>
        <Art src={robot} x={1280} y={250} size={560} />
        <text
          x={1560}
          y={800}
          textAnchor="middle"
          fontSize={34}
          fontWeight={700}
          fill={colors.violet}
        >
          Claude
        </text>
      </Appear>
      <Arrow
        from={{ x: 1090, y: 400 }}
        to={{ x: 1290, y: 520 }}
        color={colors.blue}
        draw={progress(at(3), 0.5, 0.5)}
      />
      <Arrow
        from={{ x: 1040, y: 740 }}
        to={{ x: 1290, y: 620 }}
        color={colors.violet}
        draw={progress(at(3), 0.9, 0.5)}
      />
      <QuestionMark x={1120} y={230} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
