// 文と動きの対応 (左にコード、右に手順の札。1 文で動かすのは 1 か所)
// 0 「まず、この ID を使っている場所を、すべて洗い出します。」「使っている場所」の札が出る。
// 1 「Claude Console の使用量のページを書き出すと、キーとモデルごとに分かります。」札の中に 2 行 (画面用・夜間用)、青い ID の札。
// 2 「廃止予告には、推奨の移行先が添えられています。」「推奨の移行先」の札に、紫の ID の札。
// 3 「この移行先を、同じ評価のセットで試します。」同じ札に「評価のセット」の札と矢印。
// 4 「評価を通ったら、設定の ID を移行先に替えます。」コードの model の行が、紫の ID に書き換わる。
// 5 「画面も夜間のまとめ処理も、廃止の日より前に移します。」「切り替え後」の札に 2 行 (画面用・夜間用)、紫の ID の札。
// 6 「ID のほかに変える設定があるかは、移行ガイドで確かめます。」「移行ガイド」の札。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, colors, Focus, IdChip, Label, NEW_ID, OLD_ID } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";
import { useSeconds } from "./lib/time";

const LINES = [
  "// 注文サポートの設定",
  "export const SUPPORT = {",
  `  model: "${OLD_ID}",`,
  "  max_tokens: 1024,",
  "};",
];
const X = 920;
const W = 940;
const CHIP_X = 1388;

export default function Plan({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const focus = (i: number) => progress(at(i), 0.3, 0.3) * (1 - progress(at(i + 1), 0, 0.2));
  const rows = progress(at(1), 0, 0.5);
  const target = progress(at(2), 0, 0.5);
  const pill = progress(at(3), 0, 0.5);
  const moved = progress(at(5), 0, 0.5);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={250}
        width={820}
        fontSize={34}
        time={time}
        lit={[{ at: beats[4].start, lines: [2] }]}
        underlines={[
          { line: 2, text: OLD_ID, color: colors.old, from: beats[0].start, to: beats[4].start },
          { line: 2, text: NEW_ID, color: colors.next, from: beats[4].start },
        ]}
        swaps={[{ line: 2, to: `  model: "${NEW_ID}",`, at: beats[4].start }]}
      />

      <Card x={X} y={70} w={W} h={250} amount={progress(at(0), 0, 0.5)}>
        <Label x={960} y={126} size={28} fill={colors.mute}>
          使っている場所
        </Label>
      </Card>
      {[
        { label: "画面用", y: 200 },
        { label: "夜間用", y: 270 },
      ].map((row) => (
        <g key={row.label}>
          <Label x={960} y={row.y + 12} size={34} opacity={rows}>
            {row.label}
          </Label>
          <IdChip text={OLD_ID} x={CHIP_X} y={row.y} fill={colors.old} amount={rows} />
        </g>
      ))}
      <Focus x={950} y={165} width={820} height={140} amount={focus(1)} />

      <Card x={X} y={345} w={W} h={190} amount={target}>
        <Label x={960} y={397} size={28} fill={colors.mute}>
          推奨の移行先
        </Label>
      </Card>
      <IdChip text={NEW_ID} x={1496} y={470} fill={colors.next} font={32} amount={target} />
      <Focus x={1330} y={439} width={332} height={62} amount={focus(2)} />
      <g opacity={pill}>
        <rect x={960} y={438} width={250} height={64} rx={12} fill={colors.soft} />
        <Label x={1085} y={480} size={30} anchor="middle">
          評価のセット
        </Label>
        <path d="M 1228 470 H 1300" stroke={colors.mute} strokeWidth={5} strokeLinecap="round" />
        <path
          d="M 1286 454 L 1304 470 L 1286 486"
          fill="none"
          stroke={colors.mute}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <Focus x={960} y={438} width={250} height={64} amount={focus(3)} />

      <Card x={X} y={560} w={W} h={250} amount={moved}>
        <Label x={960} y={616} size={28} fill={colors.mute}>
          切り替え後
        </Label>
      </Card>
      {[
        { label: "画面用", y: 690 },
        { label: "夜間用", y: 760 },
      ].map((row) => (
        <g key={row.label}>
          <Label x={960} y={row.y + 12} size={34} opacity={moved}>
            {row.label}
          </Label>
          <IdChip text={NEW_ID} x={CHIP_X} y={row.y} fill={colors.next} font={32} amount={moved} />
        </g>
      ))}
      <Focus x={950} y={655} width={820} height={140} amount={focus(5)} />

      <Card x={X} y={830} w={W} h={100} amount={progress(at(6), 0, 0.5)}>
        <rect
          x={970}
          y={852}
          width={46}
          height={56}
          rx={6}
          fill="white"
          stroke={colors.ink}
          strokeWidth={5}
        />
        <path
          d="M 980 870 H 1006 M 980 882 H 1006 M 980 894 H 996"
          stroke={colors.ink}
          strokeWidth={4}
          strokeLinecap="round"
        />
        <Label x={1050} y={891} size={34}>
          移行ガイド
        </Label>
      </Card>
    </Stage>
  );
}
