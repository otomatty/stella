// 文と動きの対応 (場面 → やりたいこと → 問い。1 つのイラスト)
// 0 「利用者が、返品のしかたを尋ねました。」 利用者と吹き出しが出る。
// 1 「注文サポートは、Claude から応答を受け取りました。」 ロボットと、3 枚の札の束 (応答) が出る。
// 2 「この応答から返事の文を取り出し、画面に出したいと思います。」 店員向けの画面と、出したい文 (薄く) と矢印が出る。
// 3 「どうすればよいでしょうか。」 矢印の上に「?」が出る。
import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import customer from "../assets/art/customer.png";
import robot from "../assets/art/robot.png";
import {
  appear,
  BLOCKS,
  Diagram,
  gray,
  ink,
  kindColor,
  pink,
  StaffScreen,
  useBeatProgress,
} from "./lib/parts";

function Art({ src, x, y, size }: { src: string; x: number; y: number; size: number }) {
  return (
    <foreignObject x={x} y={y} width={size} height={size}>
      <Img src={src} alt="" style={{ display: "block", width: size, height: size }} />
    </foreignObject>
  );
}

export default function Want({ beats }: MotionProps) {
  const progress = useBeatProgress(beats);
  const p0 = progress(0);
  const p1 = progress(1);
  const p2 = progress(2);
  const p3 = progress(3, 0.35);
  return (
    <Diagram>
      <g opacity={p0} transform={appear(280, 560, p0)}>
        <Art src={customer} x={0} y={260} size={620} />
        <rect x={330} y={130} width={330} height={120} rx={22} fill="#2563EB" />
        <text x={495} y={182} textAnchor="middle" fontSize={32} fontWeight={600} fill="#FFFFFF">
          返品のしかたを
        </text>
        <text x={495} y={226} textAnchor="middle" fontSize={32} fontWeight={600} fill="#FFFFFF">
          教えてください
        </text>
      </g>
      <g opacity={p1} transform={appear(780, 600, p1)}>
        <Art src={robot} x={520} y={280} size={520} />
        <text x={780} y={850} textAnchor="middle" fontSize={32} fontWeight={600} fill="#8330C7">
          注文サポート
        </text>
      </g>
      <g opacity={p1} transform={appear(1240, 480, p1)}>
        <rect x={1150} y={350} width={180} height={260} rx={20} fill={gray} />
        {BLOCKS.map((b, i) => (
          <g key={b.kind + b.body}>
            <rect
              x={1170}
              y={370 + i * 76}
              width={140}
              height={60}
              rx={12}
              fill={kindColor(b.kind)}
            />
            <rect
              x={1190}
              y={392 + i * 76}
              width={70}
              height={14}
              rx={7}
              fill="#FFFFFF"
              opacity={0.85}
            />
          </g>
        ))}
        <text x={1240} y={650} textAnchor="middle" fontSize={30} fill={ink}>
          応答
        </text>
      </g>
      <g opacity={p2}>
        <path
          d="M 1345 480 H 1400 M 1385 462 L 1405 480 L 1385 498"
          fill="none"
          stroke={pink}
          strokeWidth={8}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g opacity={p2} transform={appear(1650, 440, p2)}>
        <StaffScreen
          x={1420}
          y={300}
          w={460}
          h={290}
          lines={[
            { text: "期限は金曜です。", show: 0.55 },
            { text: "返送先は窓口です。", show: 0.55 },
          ]}
        />
      </g>
      <g opacity={p3} transform={appear(1372, 410, p3)}>
        <circle cx={1372} cy={410} r={30} fill={pink} />
        <text x={1372} y={423} textAnchor="middle" fontSize={40} fontWeight={700} fill="#FFFFFF">
          ?
        </text>
      </g>
    </Diagram>
  );
}
