// 文と動きの対応 (4 つの置き場所を縦に並べる)
// 0 「設定の置き場所は、全部で四つです。」4 つの札 (名前) が出る。
// 1 「ホームの設定は、自分の、すべてのプロジェクトに効きます。」1 行目の説明が出る。ピンクの枠。
// 2 「プロジェクトの設定は、そのプロジェクトの全員に効きます。」2 行目の説明。ピンクの枠。
// 3 「ローカルの設定は、このプロジェクトの自分にだけ効きます。」3 行目の説明。ピンクの枠。
// (4 「組織が配る設定を、管理された設定と呼びます。」term の文。部品の文には入らない)
// 以下の番号は部品の文の番号。
// 4 「この設定は、組織の全員に効きます。」4 行目の説明。ピンクの枠。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, Label } from "./lib/parts";
import { Board, colors, widthOf } from "./lib/shared";

const PLACES = [
  {
    name: "~/.claude/settings.json",
    mono: true,
    fill: colors.muted,
    text: "自分の、すべてのプロジェクト",
  },
  {
    name: ".claude/settings.json",
    mono: true,
    fill: colors.blue,
    text: "プロジェクトの全員。リポジトリに入れる",
  },
  {
    name: ".claude/settings.local.json",
    mono: true,
    fill: colors.muted,
    text: "このプロジェクトの、自分だけ",
  },
  { name: "管理された設定", mono: false, fill: colors.violet, text: "組織の全員" },
] as const;
const Y = (i: number) => 380 + i * 130;
const NAME_X = 120;
const TEXT_X = 800;

export default function FourPlaces({ beats }: MotionProps) {
  return (
    <Board
      beats={beats}
      items={PLACES.flatMap((p, i) => {
        const w = widthOf(p.name, 28) + 40;
        return [
          {
            show: 0,
            delay: i * 0.15,
            children: (
              <Chip
                x={NAME_X + w / 2}
                y={Y(i)}
                text={p.name}
                fill={p.fill}
                mono={p.mono}
                font={28}
              />
            ),
          },
          {
            show: i + 1,
            ring: { box: [NAME_X, Y(i) - 26, w, 52] as const, from: i + 1, to: i + 2, r: 26 },
            children: <Label x={TEXT_X} y={Y(i) + 11} text={p.text} font={32} />,
          },
        ];
      })}
    />
  );
}
