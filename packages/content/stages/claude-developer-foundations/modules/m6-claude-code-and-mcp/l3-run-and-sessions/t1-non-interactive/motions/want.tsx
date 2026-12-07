// 文と動きの対応 (左から CI、Claude、承認する人)
// 0 「変更のたびに、CI が動きます。」変更の札から矢印が出て CI の枠が出る。
// 1 「その中で、テストを実行して結果を要約する処理があります。」CI の中にテスト → 要約の札。
// 2 「この要約を、Claude Code に任せたいと思います。」右に Claude。矢印が CI から Claude へ。
// 3 「ただし、画面の前で承認する人はいません。」点線の人の影。
// 4 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import robot from "../assets/art/robot.png";
import { Arrow, Art, Chip, Panel, Person, QuestionMark, colors } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Chip
        x={230}
        y={500}
        text="変更"
        color={colors.ink}
        font={38}
        amount={progress(at(0), 0, 0.4)}
      />
      <Arrow
        from={{ x: 340, y: 500 }}
        to={{ x: 470, y: 500 }}
        color={colors.ink}
        draw={progress(at(0), 0.3, 0.5)}
      />
      <Panel x={480} y={330} width={540} height={340} title="CI" amount={progress(at(0), 0.6, 0.5)}>
        <g transform="translate(270 100)">
          <Chip
            x={0}
            y={20}
            text="テストを実行"
            color={colors.blue}
            font={38}
            amount={progress(at(1), 0, 0.4)}
          />
          <Arrow
            from={{ x: 0, y: 90 }}
            to={{ x: 0, y: 150 }}
            color={colors.ink}
            draw={progress(at(1), 0.4, 0.4)}
          />
          <Chip
            x={0}
            y={190}
            text="結果を要約"
            color={colors.blue}
            font={38}
            amount={progress(at(1), 0.7, 0.4)}
          />
        </g>
      </Panel>
      <Appear x={0} y={0} amount={progress(at(2), 0, 0.5)}>
        <Art src={robot} x={1130} y={230} size={520} />
        <text
          x={1390}
          y={810}
          textAnchor="middle"
          fontSize={40}
          fontWeight={600}
          fill={colors.violet}
        >
          Claude Code
        </text>
      </Appear>
      <Arrow
        from={{ x: 1040, y: 500 }}
        to={{ x: 1230, y: 500 }}
        color={colors.violet}
        draw={progress(at(2), 0.4, 0.5)}
      />
      <Person x={1780} y={600} label="承認する人" scale={1} amount={progress(at(3), 0, 0.5)} />
      <QuestionMark x={1390} y={330} amount={progress(at(4), 0, 0.4)} size={150} />
    </Stage>
  );
}
