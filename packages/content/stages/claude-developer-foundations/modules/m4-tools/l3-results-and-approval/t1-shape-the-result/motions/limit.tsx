// 文と動きの対応 (左にコード、右に 38 件の並びと案内の札)
// 0 「注文が 38 件あっても、返すのは、最初の 10 件までにします。」2 行目を明るくする。38 個の小さな札のうち、先頭の 10 個だけが濃くなる。
// 1 「打ち切ったときは、省いたことを、Claude に伝えます。」3〜5 行目。案内の札が出る。
// 2 「案内には、注文日で絞るように、書き添えます。」4 行目にピンクの下線。札の 2 行目がピンクになる。
// (用語「ページ分割」の文は共通処理が重ねて出す。以降の番号は beats の添字)
// 3 「全件が要る仕事では、ページに分けて、順に返します。」並びが 1・2・3 のページ札に分かれる。
// 4 「Claude は、案内を読んで、絞った検索を送ります。」案内の札から Claude の札へ矢印。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, colors, Slip } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "const found = await listOrders(month);",
  "const shown = found.slice(0, 10);",
  "const note = found.length > 10",
  '  ? "10 件までです。注文日で絞ってください"',
  '  : "";',
];

export default function Limit({ beats }: MotionProps) {
  const at = useBeats(beats, [3.8, 3.4, 3.4, 3.6, 3.4]);
  const time = useSeconds();
  const cells = Array.from({ length: 38 }, (_, i) => i);
  const pages = progress(at(3), 0.3, 0.5);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={350}
        width={1000}
        fontSize={30}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [2, 3, 4] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [1] },
          { at: beats[4].start, lines: [3] },
        ]}
        underlines={[{ line: 3, text: "注文日", color: colors.accent, from: beats[2].start }]}
      />
      <g>
        {cells.map((i) => {
          const col = i % 10;
          const row = Math.floor(i / 10);
          const shown = i < 10;
          const shift = pages * Math.floor(i / 10) * 22;
          return (
            <Appear
              key={i}
              x={1180 + col * 62}
              y={170 + row * 62 + shift}
              amount={progress(at(0), 0.05 * (i % 10), 0.3)}
              opacity={shown ? 1 : 1 - 0.75 * progress(at(0), 1.4, 0.5) * (1 - pages)}
            >
              <rect width={50} height={50} rx={10} fill={shown ? colors.app : colors.gray} />
            </Appear>
          );
        })}
      </g>
      <Slip
        x={1500}
        y={540}
        width={640}
        title="Claude に添える案内"
        titleColor={colors.app}
        rows={[
          { text: "10 件までです。" },
          {
            text: "注文日で絞ってください",
            color: colors.accent,
            opacity: progress(at(2), 0.2, 0.4),
          },
        ]}
        fontSize={30}
        border={colors.app}
        amount={progress(at(1), 0.3, 0.5)}
      />
      {[0, 1, 2, 3].map((row) => (
        <Chip
          key={row}
          x={1130}
          y={195 + row * (62 + 22)}
          text={String(row + 1)}
          color={colors.accent}
          font={24}
          amount={pages}
        />
      ))}
      <Chip
        x={1300}
        y={880}
        text="Claude"
        color={colors.claude}
        solid
        font={34}
        amount={progress(at(4), 0.4, 0.4)}
      />
      <Arrow
        from={{ x: 1400, y: 700 }}
        to={{ x: 1330, y: 835 }}
        color={colors.ink}
        draw={progress(at(4), 0.6, 0.5)}
      />
    </Stage>
  );
}
