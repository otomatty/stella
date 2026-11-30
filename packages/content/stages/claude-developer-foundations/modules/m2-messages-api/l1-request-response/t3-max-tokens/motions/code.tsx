import { GREEN } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CODE, codeColors, CodeText, CodeWindow, rowY, widthOf } from "./lib/code";
import { colors } from "./lib/objects";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { PaperTape, tapeLength } from "./lib/tape";

const before = ["const response = await client.messages.create({", '  model: "claude-opus-5-5",'];
const after = [
  "  messages: [",
  '    { role: "user", content: "返品のしかたを教えてください" },',
  "  ],",
  "});",
];
const TAPE_CUT = "返品は、注文履歴の";
const TAPE_TEXT = "返品は、注文履歴の画面から申し込めます。";
const TAPE_FONT = 22;
const TX = 1280;
const TY = 490;
const cutChars = Array.from(TAPE_CUT).length;
const fullChars = Array.from(TAPE_TEXT).length;
const keywordX = CODE.x + widthOf("  ");
const numberX = CODE.x + widthOf("  max_tokens: ");

function glyphs(text: string, font: number) {
  return (
    Array.from(text).reduce((sum, char) => sum + (/[\x20-\x7e]/u.test(char) ? 0.6 : 1), 0) * font
  );
}

function Pill({
  x,
  y,
  text,
  font = 22,
  fill = "white",
  color = colors.ink,
  frame = 0,
  amount = 1,
}: {
  x: number;
  y: number;
  text: string;
  font?: number;
  fill?: string;
  color?: string;
  frame?: number;
  amount?: number;
}) {
  const width = glyphs(text, font) + 28;
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect x={-width / 2} y={-20} width={width} height={40} rx={10} fill={fill} />
      <text y={7} textAnchor="middle" fontSize={font} fill={color}>
        {text}
      </text>
      <rect
        x={-width / 2 - 4}
        y={-24}
        width={width + 8}
        height={48}
        rx={12}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </Appear>
  );
}

export default function Code({ beats }: MotionProps) {
  const at = useBeats(beats, [1.5, 0.8, 0.9, 2.2]);
  const show30 = progress(at(1), 0, 0.3);
  const erase = progress(at(3), 0, 0.22);
  const typed = Math.floor(progress(at(3), 0.22, 1.05) * 4);
  const number = typed > 0 ? "1024".slice(0, typed) : erase < 1 ? "30" : "";
  const grow = progress(at(3), 0.22, 1.4);
  const shown = cutChars + Math.floor((fullChars - cutChars) * grow);
  const prefix = Array.from(TAPE_TEXT).slice(0, shown).join("");
  const tapeEnd = TX + tapeLength(prefix || TAPE_CUT, TAPE_FONT);
  const limitX = tapeEnd + 40 * grow;
  const cutX = TX + tapeLength(TAPE_CUT, TAPE_FONT);
  const fullEnd = TX + tapeLength(TAPE_TEXT, TAPE_FONT);
  const value = at(3) > 0.05 ? number || "30" : at(1) > 0.05 ? "30" : "max_tokens";
  const stop = progress(at(2), 0.05, 0.3) * (1 - progress(at(3), 0, 0.25));
  const done = progress(at(3), 1.6, 0.3);
  return (
    <Stage>
      <Appear x={650} y={570} amount={progress(at(0), 0, 0.28)}>
        <g transform="translate(-650 -570)">
          <CodeWindow>
            {before.map((line, i) => (
              <Appear
                key={line}
                x={CODE.x}
                y={rowY(i)}
                amount={progress(at(0), 0.22 + i * 0.12, 0.26)}
              >
                <g transform={`translate(${-CODE.x} ${-rowY(i)})`}>
                  <CodeText y={rowY(i)}>{line}</CodeText>
                </g>
              </Appear>
            ))}
            <Appear x={CODE.x} y={rowY(2)} amount={progress(at(0), 0.46, 0.26)}>
              <g transform={`translate(${-CODE.x} ${-rowY(2)})`}>
                <CodeText y={rowY(2)} color={codeColors.assistant}>
                  {"  max_tokens"}
                </CodeText>
                <text
                  x={CODE.x + widthOf("  max_tokens")}
                  y={rowY(2)}
                  fontFamily='"JetBrains Mono", "Noto Sans JP", monospace'
                  fontSize={CODE.font}
                  fill="white"
                  xmlSpace="preserve"
                >
                  {number ? `: ${number},` : ": "}
                </text>
                <rect
                  x={keywordX}
                  y={rowY(2) + 8}
                  width={widthOf("max_tokens")}
                  height={4}
                  rx={2}
                  fill={codeColors.assistant}
                />
                <Pill x={560} y={rowY(2)} text="出力の上限" font={20} fill={codeColors.assistant} />
                <rect
                  x={numberX - 8}
                  y={rowY(2) - 30}
                  width={widthOf("30") + 16}
                  height={42}
                  rx={6}
                  fill="none"
                  stroke={colors.accent}
                  strokeWidth={4}
                  opacity={show30 * (1 - erase)}
                />
              </g>
            </Appear>
            {after.map((line, i) => (
              <Appear
                key={line}
                x={CODE.x}
                y={rowY(3 + i)}
                amount={progress(at(0), 0.58 + i * 0.12, 0.26)}
              >
                <g transform={`translate(${-CODE.x} ${-rowY(3 + i)})`}>
                  <CodeText y={rowY(3 + i)} color={i === 1 ? codeColors.user : "white"}>
                    {line}
                  </CodeText>
                </g>
              </Appear>
            ))}
          </CodeWindow>
        </g>
      </Appear>
      {/* 右の小さいテープ。x=1280..1752、線は切れているとき x=1510、終わると x=1792。 */}
      <Appear x={TX} y={TY} amount={progress(at(0), 0.15, 0.4)}>
        <PaperTape
          text={TAPE_TEXT}
          font={TAPE_FONT}
          width={tapeLength(TAPE_TEXT, TAPE_FONT)}
          written={shown / fullChars}
        />
      </Appear>
      <Appear x={limitX} y={TY - 6} amount={progress(at(0), 0.2, 0.35)}>
        <path d="M 0 0 V 76" stroke={colors.accent} strokeWidth={4} strokeDasharray="8 8" />
        <rect
          x={-8}
          y={4}
          width={18}
          height={68}
          rx={4}
          fill="none"
          stroke={colors.accent}
          strokeWidth={4}
          opacity={stop}
        />
      </Appear>
      <Pill
        x={limitX}
        y={TY + 118}
        text={value}
        frame={value === "30" && at(3) < 0.05 ? show30 : 0}
        amount={progress(at(0), 0.3, 0.3)}
      />
      <Pill x={cutX} y={TY + 174} text="途中で止まる" color={colors.accent} amount={stop} />
      <Appear x={fullEnd} y={TY + 174} amount={done}>
        <rect x={-72} y={-20} width={144} height={40} rx={10} fill={GREEN} />
        <text y={7} textAnchor="middle" fontSize={22} fill="white">
          書き終わり
        </text>
      </Appear>
    </Stage>
  );
}
