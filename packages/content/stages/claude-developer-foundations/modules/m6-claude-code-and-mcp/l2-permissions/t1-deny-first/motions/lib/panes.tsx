import {
  CodePane,
  type CodeLit,
  type CodeSwap,
  type CodeUnderline,
} from "../../../../../../../../remotion/lib/code-pane";
import { colors } from "./parts";
import { Appear } from "./shared";

export const A_LINES = [
  "{",
  '  "permissions": {',
  '    "deny": ["Bash(npm run publish-*)"]',
  "  }",
  "}",
];
export const B_LINES = [
  "{",
  '  "permissions": {',
  '    "allow": ["Bash(npm run publish-preview)"]',
  "  }",
  "}",
];
export const A_FIXED = '    "deny": ["Bash(npm run publish-prod)"]';

const A = { x: 40, y: 290, w: 976, h: 266 };
const B = { x: 40, y: 650, w: 976, h: 266 };

/** 左に 2 つの設定ファイル。上が共有、下が個人。 */
export function Panes({
  time,
  a = 1,
  b = 1,
  litA,
  litB,
  underlinesA,
  underlinesB,
  swapsA,
}: {
  time: number;
  a?: number;
  b?: number;
  litA?: CodeLit[];
  litB?: CodeLit[];
  underlinesA?: CodeUnderline[];
  underlinesB?: CodeUnderline[];
  swapsA?: CodeSwap[];
}) {
  return (
    <g>
      <Appear x={A.x + A.w / 2} y={A.y + A.h / 2} amount={a}>
        <g transform={`translate(${-(A.x + A.w / 2)} ${-(A.y + A.h / 2)})`}>
          <text x={A.x} y={A.y - 22} fontSize={28} fill={colors.ink}>
            共有の設定 .claude/settings.json
          </text>
          <CodePane
            lines={A_LINES}
            x={A.x}
            y={A.y}
            width={A.w}
            fontSize={28}
            time={time}
            lit={litA}
            underlines={underlinesA}
            swaps={swapsA}
          />
        </g>
      </Appear>
      <Appear x={B.x + B.w / 2} y={B.y + B.h / 2} amount={b}>
        <g transform={`translate(${-(B.x + B.w / 2)} ${-(B.y + B.h / 2)})`}>
          <text x={B.x} y={B.y - 22} fontSize={28} fill={colors.ink}>
            個人の設定 .claude/settings.local.json
          </text>
          <CodePane
            lines={B_LINES}
            x={B.x}
            y={B.y}
            width={B.w}
            fontSize={28}
            time={time}
            lit={litB}
            underlines={underlinesB}
          />
        </g>
      </Appear>
    </g>
  );
}
