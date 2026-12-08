// 文と動きの対応 (左にコード、右に枠。コードは 5 行の枠の中で書き換える)
// 0 「いまのコードは、規則集も記録も、そのまま system に入れています。」2 行目を明るくし、枠に札が全部積まれる。
// 1 「枠に収まっても、トークンが増えるほど、思い出す力は落ちます。」コードの下に説明の札。
// 2 「返品の章は、その中のほんの一部です。」青の札を囲む。
// 3 「そのため、答えがこの規則を見落とします。」説明の札が「答え」の札に替わり、✕ が付く。
// 4 「そこで、system には目印だけを入れます。」2 行目を目印に書き換える。灰色の札が薄くなり、目印の札が入る。
// 5 「そして、読むための道具を渡します。」4 行目に tools を書き足す。道具の札が入る。
// 6 「Claude は、必要になったときに、ファイルを読みます。」道具の札から右のファイル棚の returns.md へ矢印。
// 7 「枠に入るのは、返品の章だけになりました。」returns.md から青の札が枠に入り、○ が付く。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { chapters, IN_W, IN_X, StackBlock, WIN } from "./lib/ctx";
import {
  Arrow,
  Blk,
  colors,
  flight,
  Mark,
  Note,
  progress,
  Stage,
  useBeats,
  useSeconds,
  Win,
} from "./lib/kit";

const LINES = [
  "await client.messages.create({",
  "  system: manual + pastTickets,",
  "  messages,",
  "",
  "});",
];
const FILES = ["shipping.md", "returns.md", "warranty.md", "payment.md"];
const SHELF = { x: 1650, y: 250, w: 230, h: 460 };

export default function Fix({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const stack = (i: number) => progress(at(0), i * 0.12, 0.4);
  const cut = progress(at(4), 0, 0.5);
  const note1 = progress(at(1), 0, 0.4) * (1 - progress(at(3), 0, 0.3));
  const note2 = progress(at(3), 0.1, 0.4) * (1 - progress(at(4), 0, 0.3));
  const retFocus = progress(at(2), 0, 0.3) * (1 - progress(at(3), 0, 0.3));
  const pointer = progress(at(4), 0.25, 0.4);
  const tool = progress(at(5), 0, 0.4);
  const shelf = progress(at(6), 0, 0.4);
  const link = progress(at(6), 0.3, 0.5) * (1 - progress(at(7), 0.6, 0.3));
  const fly = progress(at(7), 0, 0.8);
  const from = { x: SHELF.x + 20, y: 375 };
  const to = { x: IN_X, y: 359 };
  const arc = flight(from, to, fly, 80);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={250}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[5].start, lines: [3] },
        ]}
        swaps={[
          { line: 1, to: '  system: "Rules: policies/returns.md",', at: beats[4].start },
          { line: 3, to: "  tools: [readFile],", at: beats[5].start },
        ]}
      />
      <Note
        x={40}
        y={590}
        w={976}
        lines={["トークンが増えるほど、思い出す力は落ちる"]}
        amount={note1}
        font={32}
      />
      <Note
        x={40}
        y={590}
        w={976}
        title="答え"
        lines={["返品の規則を見落とす"]}
        amount={note2}
        font={32}
      />
      <Mark kind="ng" x={940} y={655} amount={note2} />
      <Win x={WIN.x} y={WIN.y} w={WIN.w} h={WIN.h} title="コンテキスト">
        {chapters.map((c, i) => (
          <StackBlock
            key={c.id}
            id={c.id}
            amount={stack(i)}
            opacity={1 - cut}
            focus={c.blue ? retFocus : 0}
          />
        ))}
        <Blk
          x={IN_X}
          y={175}
          w={IN_W}
          h={76}
          lines={["policies/returns.md"]}
          fill="white"
          ink={colors.blue}
          mono
          font={26}
          stroke={colors.blue}
          dashed
          amount={pointer}
        />
        <Blk
          x={IN_X}
          y={267}
          w={IN_W}
          h={76}
          lines={["readFile"]}
          fill={colors.violet}
          ink="white"
          mono
          amount={tool}
        />
        <Blk
          x={IN_X}
          y={359}
          w={IN_W}
          h={76}
          lines={["返品の章"]}
          fill={colors.blue}
          ink="white"
          amount={fly >= 1 ? 1 : 0}
        />
      </Win>
      <Win x={SHELF.x} y={SHELF.y} w={SHELF.w} h={SHELF.h} title="ファイル" amount={shelf} />
      {FILES.map((name, i) => (
        <Blk
          key={name}
          x={SHELF.x + 20}
          y={SHELF.y + 25 + i * 100}
          w={190}
          h={76}
          lines={[name]}
          mono
          font={22}
          amount={shelf}
          fill={i === 1 ? colors.blue : colors.gray}
          ink={i === 1 ? "white" : colors.ink}
          focus={i === 1 ? link : 0}
          opacity={i === 1 && fly > 0 ? 1 - Math.min(1, fly * 2) * 0.7 : 1}
        />
      ))}
      <Arrow
        from={{ x: WIN.x + WIN.w - 20, y: 305 }}
        to={{ x: SHELF.x - 8, y: 375 }}
        amount={link}
        color={colors.violet}
      />
      {fly > 0 && fly < 1 ? (
        <Blk
          x={arc.x}
          y={arc.y}
          w={IN_W * (0.4 + 0.6 * fly)}
          h={76}
          lines={["返品の章"]}
          fill={colors.blue}
          ink="white"
        />
      ) : null}
      <Mark kind="ok" x={WIN.x + WIN.w - 50} y={WIN.y - 30} amount={progress(at(7), 0.9, 0.3)} />
    </Stage>
  );
}
