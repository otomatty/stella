// 分館の本、手元に残したい知らせ、問い、窓口から渡る票の順に見せる。
import { BLUE, INK, LINE, VIOLET, Text } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Ticket, useTicketTime } from "./ticket";

export default function PickupCounter({ beats }: MotionProps) {
  const { enter } = useTicketTime(beats);
  const handoff = enter(4);
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" aria-hidden="true">
      <g transform="translate(1085 190)">
        <rect width={660} height={430} rx={28} fill="#f5f7fb" stroke={LINE} strokeWidth={4} />
        <path d="M70 125H590M70 345H590" stroke={LINE} strokeWidth={6} strokeLinecap="round" />
        <Text x={330} y={90} size={44}>
          分館
        </Text>
        <g transform="translate(248 155)">
          <rect width={165} height={181} rx={9} fill={BLUE} />
          <path d="M20 6V174" stroke="#fff" strokeWidth={3} opacity={0.65} />
          <circle cx={95} cy={70} r={28} fill="#fff" />
          <circle cx={108} cy={60} r={26} fill={BLUE} />
          <Text x={95} y={142} size={30} fill="#fff">
            月の本
          </Text>
        </g>
      </g>
      <g transform="translate(150 495)">
        <rect
          x={35}
          y={55}
          width={790}
          height={257}
          rx={18}
          fill="#eef2f9"
          stroke={LINE}
          strokeWidth={4}
        />
        <rect width={860} height={66} rx={14} fill="#e0e9f8" stroke={LINE} strokeWidth={4} />
        <Text x={430} y={175} size={46} fill={INK}>
          取り寄せ窓口
        </Text>
      </g>
      <g opacity={enter(1) * (1 - handoff)}>
        <rect
          x={320}
          y={310}
          width={520}
          height={180}
          rx={20}
          fill="#fff"
          stroke={BLUE}
          strokeWidth={4}
          strokeDasharray="12 12"
        />
        <Text x={580} y={417} size={42} fill={BLUE}>
          受け取る約束
        </Text>
      </g>
      <Text x={1415} y={705} size={40} fill={VIOLET} opacity={enter(2)}>
        貸出中なら知らせが届く
      </Text>
      <Text x={968} y={415} size={90} fill={BLUE} opacity={enter(3) * (1 - handoff)}>
        ?
      </Text>
      <Ticket
        x={320 + (1 - handoff) * 560}
        y={310}
        label="取り寄せ票"
        value="月の本"
        opacity={handoff}
      />
    </svg>
  );
}
