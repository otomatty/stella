// 文と動きの対応 (置き場所の行と、届く先の列の表。最後の文は term の文なので部品の文には入らない)
// 0 「設定の置き場所ごとに、届く先を見比べます。」列の見出し (自分の端末・同僚の端末・クラウド) が出る。
// 1 「ホームの設定とローカルの設定は、自分の端末だけです。」1・2 行目が出る (○✕)。
// 2 「リポジトリに入れた設定は、同僚の端末とクラウドにも届きます。」3 行目。
// 3 「端末に配る管理設定は、クラウドには届きません。」4 行目。
// 4 「組織がサーバーから配る設定は、クラウドにも届きます。」5 行目。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Check, Chip, Cross, Label } from "./lib/parts";
import { Board, colors, widthOf } from "./lib/shared";

const COLS = ["自分の端末", "同僚の端末", "クラウド"];
const CX = (c: number) => 1100 + c * 270;
const Y = (r: number) => 400 + r * 110;
const ROWS = [
  { name: "~/.claude/settings.json", mono: true, fill: colors.muted, ok: [1, 0, 0], at: 1 },
  { name: ".claude/settings.local.json", mono: true, fill: colors.muted, ok: [1, 0, 0], at: 1 },
  { name: ".claude/settings.json", mono: true, fill: colors.blue, ok: [1, 1, 1], at: 2 },
  { name: "端末に配る管理設定", mono: false, fill: colors.violet, ok: [null, null, 0], at: 3 },
  { name: "サーバーで管理する設定", mono: false, fill: colors.violet, ok: [null, null, 1], at: 4 },
] as const;
const NAME_X = 60;

export default function ReachMatrix({ beats }: MotionProps) {
  return (
    <Board
      beats={beats}
      items={[
        ...COLS.map((c, i) => ({
          show: 0,
          delay: i * 0.15,
          children: (
            <Label x={CX(i)} y={330} text={c} anchor="middle" color={colors.muted} font={28} />
          ),
        })),
        ...ROWS.flatMap((r, i) => {
          const w = widthOf(r.name, 26) + 40;
          return [
            {
              show: r.at,
              ring: { box: [NAME_X, Y(i) - 26, w, 52] as const, from: r.at, to: r.at + 1, r: 26 },
              children: (
                <Chip
                  x={NAME_X + w / 2}
                  y={Y(i)}
                  text={r.name}
                  fill={r.fill}
                  mono={r.mono}
                  font={26}
                />
              ),
            },
            ...r.ok.flatMap((ok, c) =>
              ok === null
                ? []
                : [
                    {
                      show: r.at,
                      delay: 0.2 + c * 0.12,
                      children: ok ? (
                        <Check x={CX(c)} y={Y(i)} r={24} />
                      ) : (
                        <Cross x={CX(c)} y={Y(i)} s={20} />
                      ),
                    },
                  ],
            ),
          ];
        }),
      ]}
    />
  );
}
