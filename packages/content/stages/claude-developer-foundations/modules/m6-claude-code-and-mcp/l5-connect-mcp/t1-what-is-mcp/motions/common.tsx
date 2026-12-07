// 文と動きの対応 (共通の約束 = MCP を置く)。用語「MCP」の文は共通処理が重ねて出すので、beats には入らない。
// 0 「そこで、アプリと仕組みの間に、共通の約束を 1 つ置きます。」中央に紫の縦の帯「共通の約束」。左右にアプリ 2 つと仕組み 2 つ。
// (用語の文)
// 1 「MCP は、誰でも使える、公開された規格です。」帯をピンクの枠で囲む。
// 2 「仕組みは、約束に沿った MCP サーバーとして用意します。」仕組みの札が紫になり「MCP サーバー」と添える。帯から仕組みへ線。
// 3 「アプリは、約束に沿ってサーバーにつなぎます。」アプリから帯へ線。
// 4 「新しく作るアプリも、同じサーバーにそのままつなげます。」左中央に新しいアプリ。帯への線 1 本だけ、ピンクの枠。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear } from "./lib/shared";
import { Arrow, Box, colors } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

const BAND = 950;
export default function Common({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 2.8, 3.2, 2.6, 3.4]);
  const bandIn = progress(at(0), 0, 0.6);
  const toServer = progress(at(2), 0.6, 0.6);
  const toBand = progress(at(3), 0.3, 0.6);
  const added = progress(at(4), 0, 0.5);
  const asServer = progress(at(2), 0, 0.4);
  const open = progress(at(1), 0, 0.4) * (1 - progress(at(2), 0, 0.2));
  return (
    <Stage>
      <Appear x={BAND} y={520} amount={bandIn}>
        <rect
          x={-70}
          y={-390}
          width={140}
          height={780}
          rx={24}
          fill={colors.server}
          opacity={0.14}
        />
        <rect
          x={-70}
          y={-390}
          width={140}
          height={780}
          rx={24}
          fill="none"
          stroke={colors.server}
          strokeWidth={5}
        />
        <rect
          x={-82}
          y={-402}
          width={164}
          height={804}
          rx={30}
          fill="none"
          stroke={colors.accent}
          strokeWidth={4}
          opacity={open}
        />
        {Array.from("共通の約束").map((c, i) => (
          <text
            key={c + String(i)}
            y={-165 + i * 70}
            textAnchor="middle"
            fontSize={44}
            fontWeight={600}
            fill={colors.ink}
          >
            {c}
          </text>
        ))}
      </Appear>
      <Box x={330} y={290} w={420} h={130} color={colors.app} title="チャットのアプリ" />
      <Box
        x={330}
        y={750}
        w={420}
        h={130}
        color={colors.app}
        title="開発の補助のアプリ"
        font={30}
      />
      <Box
        x={1560}
        y={290}
        w={420}
        h={150}
        color={asServer > 0.5 ? colors.server : colors.ink}
        title="注文の仕組み"
        sub={asServer > 0.5 ? "MCP サーバー" : undefined}
        subFont={26}
      />
      <Box
        x={1560}
        y={750}
        w={420}
        h={150}
        color={asServer > 0.5 ? colors.server : colors.ink}
        title="配送の仕組み"
        sub={asServer > 0.5 ? "MCP サーバー" : undefined}
        subFont={26}
      />
      <Arrow
        from={{ x: 1030, y: 300 }}
        to={{ x: 1340, y: 300 }}
        color={colors.server}
        draw={toServer}
      />
      <Arrow
        from={{ x: 1030, y: 740 }}
        to={{ x: 1340, y: 740 }}
        color={colors.server}
        draw={toServer}
      />
      <Arrow from={{ x: 540, y: 290 }} to={{ x: 880, y: 330 }} color={colors.app} draw={toBand} />
      <Arrow from={{ x: 540, y: 750 }} to={{ x: 880, y: 710 }} color={colors.app} draw={toBand} />
      <Box
        x={330}
        y={520}
        w={420}
        h={130}
        color={colors.app}
        title="配送担当のアプリ"
        amount={added}
        frame={progress(at(4), 0.9, 0.3)}
        font={30}
      />
      <Arrow
        from={{ x: 540, y: 520 }}
        to={{ x: 880, y: 520 }}
        color={colors.app}
        draw={progress(at(4), 0.6, 0.6)}
      />
    </Stage>
  );
}
