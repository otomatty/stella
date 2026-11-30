import type { MotionProps } from "../../../../../../../remotion/motions";
import { CODE, codeColors, CodeText, CodeWindow, rowY, widthOf } from "./lib/code";
import { colors, MessageCard } from "./lib/objects";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import {
  FOLDER,
  FolderBack,
  FolderPockets,
  MESSAGES_SLOT,
  question,
  ROLE_TEXT,
  RoleCard,
  SYSTEM_SLOT,
} from "./lib/system";

const lines = [
  "const request = {",
  `  system: "${ROLE_TEXT}",`,
  "  messages: [",
  '    { role: "user", content: "注文した本がまだ届きません" },',
  "  ],",
  "",
  "};",
];
const stringX = CODE.x + widthOf("  system: ");
const stringWidth = widthOf(`"${ROLE_TEXT}"`);

export default function Code({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 0.6, 0.6, 0.6]);
  const user = progress(at(3));
  const system = progress(at(1)) * (1 - user);
  return (
    <Stage>
      <Appear x={650} y={570} amount={progress(at(0), 0, 0.35)}>
        <g transform="translate(-650 -570)">
          <CodeWindow>
            {/* 配列の枠は y=486..696。system の行 (y=444) は枠の外。 */}
            <Appear x={650} y={591} amount={progress(at(1))}>
              <rect
                x={-482}
                y={-105}
                width={1012}
                height={210}
                rx={10}
                fill="none"
                stroke={codeColors.user}
                strokeWidth={2}
              />
            </Appear>
            {lines.map((line, i) => {
              if (!line) return null;
              const y = rowY(i);
              const amount = i === 0 || i === 6 ? 1 : progress(at(0), 0.6 + (i - 1) * 0.4, 0.35);
              const focus = i === 1 ? system : i === 3 ? user : 0;
              return (
                <Appear key={line} x={CODE.x} y={y} amount={amount}>
                  <g transform={`translate(${-CODE.x} ${-y})`}>
                    <rect
                      x={168}
                      y={y - 33}
                      width={1008}
                      height={46}
                      rx={8}
                      fill={i === 1 ? codeColors.assistant : codeColors.user}
                      opacity={focus * 0.14}
                    />
                    <CodeText
                      y={y}
                      color={i === 1 ? codeColors.assistant : i === 3 ? codeColors.user : "white"}
                      opacity={1 - (1 - focus) * progress(at(1)) * 0.35}
                    >
                      {line}
                    </CodeText>
                  </g>
                </Appear>
              );
            })}
            {[1, 2].map((row) => (
              <Appear
                key={row}
                x={CODE.x + widthOf("  ") - 9}
                y={rowY(row) - 11}
                amount={progress(at(0), 1.1, 0.35)}
              >
                <rect x={-1.5} y={-17} width={3} height={34} rx={1.5} fill={colors.accent} />
              </Appear>
            ))}
            <Appear
              x={stringX + stringWidth / 2}
              y={rowY(1) + 9}
              amount={progress(at(2))}
              opacity={1 - user}
            >
              <rect
                x={-stringWidth / 2}
                width={stringWidth}
                height={4}
                rx={2}
                fill={codeColors.assistant}
              />
            </Appear>
            <Appear x={1000} y={rowY(1) - 8} amount={progress(at(2))} opacity={1 - user}>
              <rect x={-62} y={-22} width={124} height={44} rx={10} fill={codeColors.assistant} />
              <text y={8} textAnchor="middle" fontSize={24} fill={colors.ink}>
                文字列
              </text>
            </Appear>
          </CodeWindow>
        </g>
      </Appear>
      {/* 場面2の書類ばさみを60%に縮小。外形 x=1262..1838、y=370..700。 */}
      <Appear x={1550} y={535} amount={progress(at(0), 0.2, 0.4)}>
        <g transform={`scale(0.6) translate(${-FOLDER.cx} ${-FOLDER.cy})`}>
          <FolderBack />
          <g transform={`translate(${SYSTEM_SLOT.x} ${SYSTEM_SLOT.y})`}>
            <RoleCard contentY={-24} />
          </g>
          <g transform={`translate(${MESSAGES_SLOT.x} ${MESSAGES_SLOT.y})`}>
            <MessageCard message={question} width={620} contentY={-24} />
            <rect
              x={-316}
              y={-48}
              width={632}
              height={90}
              rx={18}
              fill="none"
              stroke={colors.accent}
              strokeWidth={4}
              opacity={user}
            />
          </g>
          <FolderPockets systemMark={system} messagesMark={user} />
        </g>
      </Appear>
    </Stage>
  );
}
