// 文と動きの対応 (3 本の道: 使う場所 → 指示の出どころ → Claude)
// 0 「claude.ai では、アプリが会話の開始時に、指示を付けます。」1 本目 (claude.ai → アプリの指示 → Claude)。
// (用語「システムプロンプト」の文は共通処理が重ねて出す。1 本目の札の名前を「システムプロンプト」にする)
// 1 「Messages API では、呼び出すアプリが、リクエストの system に書きます。」2 本目。
// 2 「Claude Code では、プロジェクトの CLAUDE.md が読み込まれます。」3 本目。
// 3 「指示が届く場所は、使う場所ごとに違います。」3 枚の紫の札にピンクの枠。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, Chip, colors } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const ROWS = [
  { place: "claude.ai", rule: ["システムプロンプト"], y: 260 },
  { place: "Messages API", rule: ["リクエストの system"], y: 520 },
  { place: "Claude Code", rule: ["プロジェクトの CLAUDE.md"], y: 780 },
];

export default function ThreePaths({ beats }: MotionProps) {
  const at = useBeats(beats);
  const frame = progress(at(3), 0.1, 0.4);
  return (
    <Stage>
      {ROWS.map((row, i) => {
        const a = progress(at(i), 0, 0.5);
        const shown = i === 0 && at(1) >= 0 ? row.rule : i === 0 ? ["アプリの指示"] : row.rule;
        return (
          <g key={row.place}>
            <Chip
              x={290}
              y={row.y}
              text={row.place}
              color={colors.user}
              solid
              font={32}
              amount={a}
            />
            <Card
              x={900}
              y={row.y}
              w={520}
              font={32}
              color={colors.system}
              lines={shown}
              amount={a}
              frame={frame}
            />
            <Appear x={1500} y={row.y} amount={a}>
              <rect x={-100} y={-48} width={200} height={96} rx={18} fill={colors.gray} />
              <text textAnchor="middle" y={12} fontSize={32} fontWeight={600} fill={colors.ink}>
                Claude
              </text>
            </Appear>
          </g>
        );
      })}
      {ROWS.map((row, i) => (
        <HArrow key={row.place} y={row.y} draw={progress(at(i), 0.3, 0.4)} />
      ))}
    </Stage>
  );
}

function HArrow({ y, draw }: { y: number; draw: number }) {
  return (
    <g
      opacity={draw}
      fill="none"
      stroke={colors.system}
      strokeWidth={7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={`M 1180 ${y} L 1370 ${y}`} />
      <path d={`M 1350 ${y - 16} L 1376 ${y} L 1350 ${y + 16}`} />
    </g>
  );
}
