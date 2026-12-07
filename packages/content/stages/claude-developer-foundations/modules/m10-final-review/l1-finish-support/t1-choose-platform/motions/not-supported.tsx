// 文と動きの対応 (左に使っている機能、右に Bedrock の公式ページの一覧)。用語の文 (0) は共通処理が重ねて出すので、この部品の beats には入らない。
// (用語 クラウド基盤の幕)
// motion の beats の添字: 0 = 「使う機能が移行先で使えるかを、公式のページで確かめます。」 1 = 「Bedrock のページには、使えない機能の一覧があります。」
//   2 = 「Files API は、入力元の項目に入っています。」 3 = 「Message Batches は、API の項目に入っています。」 4 = 「どちらも、bedrock-runtime では使えません。」
// 0 左にだいだい・青の札 (Message Batches API・Files API)。
// 1 右に公式ページの一覧の枠が出る。
// 2 1 行目をピンクの枠で囲み、青で Files API に下線。
// 3 4 行目を囲み、だいだいで Message Batches に下線。
// 4 左の 2 つの札に赤の ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, colors, Cross, MONO, Pill, progress, Stage, textWidth, useBeats } from "./lib/kit";

const LINES = [
  "Input sources (URL sources for images and documents, Files API)",
  "API endpoints (Message Batches, Models, Admin, Compliance, Usage and Cost)",
];
const FONT = 27;
const X0 = 575;
const Y0 = 500;
const STEP = 120;

export default function NotSupported({ beats }: MotionProps) {
  const at = useBeats(beats, [3.8, 3.4, 3.0, 3.4, 3.4]);
  const f1 = progress(at(2), 0.2, 0.3) * (1 - progress(at(3), 0, 0.2));
  const f4 = progress(at(3), 0.2, 0.3);
  return (
    <Stage>
      <Pill
        x={300}
        y={470}
        text="Message Batches API"
        color={colors.amber}
        solid
        font={30}
        amount={progress(at(0), 0.2, 0.4)}
      />
      <Pill
        x={300}
        y={640}
        text="Files API"
        color={colors.blue}
        solid
        font={30}
        amount={progress(at(0), 0.7, 0.4)}
      />
      <Cross x={70} y={470} amount={progress(at(4), 0.2, 0.4)} size={26} />
      <Cross x={70} y={640} amount={progress(at(4), 0.6, 0.4)} size={26} />
      <Appear x={1210} y={520} amount={progress(at(1), 0, 0.5)}>
        <rect
          x={-670}
          y={-250}
          width={1340}
          height={500}
          rx={24}
          fill="white"
          stroke={colors.violet}
          strokeWidth={6}
        />
        <text x={-635} y={-180} fontSize={32} fontWeight={700} fill={colors.violet}>
          Amazon Bedrock (bedrock-runtime)
        </text>
        <text x={-635} y={-120} fontSize={28} fontWeight={700} fill={colors.ink}>
          Features not supported
        </text>
      </Appear>
      {LINES.map((line, i) => (
        <g key={line} opacity={progress(at(1), 0.4 + i * 0.2, 0.4)}>
          <text
            x={X0}
            y={Y0 + i * STEP}
            fontSize={FONT}
            fontWeight={600}
            fontFamily={MONO}
            fill={colors.ink}
          >
            {line}
          </text>
        </g>
      ))}
      <g opacity={f1}>
        <rect
          x={X0 - 16}
          y={Y0 - 38}
          width={Math.min(1310, textWidth(LINES[0], FONT, true) + 32)}
          height={60}
          rx={10}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
        />
        <rect
          x={X0 + textWidth("Input sources (URL sources for images and documents, ", FONT, true)}
          y={Y0 + 12}
          width={textWidth("Files API", FONT, true)}
          height={5}
          fill={colors.blue}
        />
      </g>
      <g opacity={f4}>
        <rect
          x={X0 - 16}
          y={Y0 + STEP - 38}
          width={Math.min(1310, textWidth(LINES[1], FONT, true) + 32)}
          height={60}
          rx={10}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
        />
        <rect
          x={X0 + textWidth("API endpoints (", FONT, true)}
          y={Y0 + STEP + 12}
          width={textWidth("Message Batches", FONT, true)}
          height={5}
          fill={colors.amber}
        />
      </g>
    </Stage>
  );
}
