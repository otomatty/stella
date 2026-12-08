// 文と動きの対応 (左に CLAUDE.md の 2 行、右に受け取り方の枠)
// 0 「CLAUDE.md には、.env は書き換えない、と書けます。」コードの枠が出る。
// 1 「Claude は、この文章を指示として読みます。」2 行目を明るくし、右の枠に「指示として読む」の札。
// 2 「ただし、CLAUDE.md は、必ず守らせる設定ではありません。」赤の縁の札「必ず守られるとは限らない」。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Panel, Tag } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const LINES = ["# 注文サポートの約束", ".env は書き換えない。"];

export default function ClaudeMd({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.8, 2.4, 3.2]);
  return (
    <Stage>
      <Appear x={528} y={510} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-528 -510)">
          <text x={40} y={398} fontSize={30} fill={colors.ink}>
            CLAUDE.md
          </text>
          <CodePane
            lines={LINES}
            x={40}
            y={420}
            width={976}
            fontSize={36}
            time={time}
            lit={[{ at: beats[1].start, lines: [1] }]}
          />
        </g>
      </Appear>
      <Panel
        x={1090}
        y={300}
        w={770}
        h={500}
        title="Claude の受け取り方"
        amount={progress(at(1), 0, 0.5)}
      >
        <Tag text="指示として読む" x={1475} y={470} font={32} amount={progress(at(1), 0.3, 0.4)} />
        <Tag
          text="必ず守られるとは限らない"
          x={1475}
          y={650}
          font={32}
          color={colors.deny}
          stroke={colors.deny}
          amount={progress(at(2), 0.2, 0.4)}
        />
      </Panel>
    </Stage>
  );
}
