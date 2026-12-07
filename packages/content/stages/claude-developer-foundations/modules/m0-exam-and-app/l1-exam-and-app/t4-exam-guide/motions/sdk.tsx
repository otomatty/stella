// 文と動きの対応 (Claude Code のドキュメント)
// 0 「Agent SDK の仕様は、Claude Code のドキュメントにあります。」窓と札。「Agent SDK」を囲む。
// 1 「Claude Code は、コードを調べたり変更したりする開発用のツールです。」右に「Claude Code」の箱。
// 2 「Agent SDK は、その仕組みを自分のアプリから使うためのライブラリーです。」矢印と「Agent SDK」の箱。
// 3 「注文サポートにエージェントを足すときは、ここを開きます。」矢印と「注文サポート」の箱。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { DocWindow } from "./lib/docs";
import { Arrow, Card, Chip, colors, Txt } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

const SIDE = ["Overview", "Agent SDK", "Quickstart", "Hooks"];

export default function Sdk({ beats }: MotionProps) {
  const at = useBeats(beats, [5.2, 4.6, 5.0, 4.4]);
  return (
    <Stage>
      <Chip
        x={960}
        y={130}
        text="Claude Code のドキュメント"
        font={40}
        color={colors.blue}
        solid
        amount={progress(at(0), 0, 0.4)}
      />
      <DocWindow
        x={960}
        y={560}
        w={1620}
        h={720}
        address="code.claude.com/docs"
        side={SIDE}
        hi={1}
        hiAmount={progress(at(0), 0.8, 0.4)}
        amount={progress(at(0), 0.3, 0.5)}
      >
        <Card
          x={190}
          y={280}
          w={300}
          h={170}
          amount={progress(at(1), 0, 0.4)}
          color={colors.violet}
        >
          <Txt y={-10} size={38}>
            Claude Code
          </Txt>
          <Txt y={40} size={28} color={colors.mute}>
            開発用のツール
          </Txt>
        </Card>
        <Arrow
          from={{ x: 350, y: 280 }}
          to={{ x: 430, y: 280 }}
          color={colors.ink}
          draw={progress(at(2), 0, 0.4)}
        />
        <Card
          x={600}
          y={280}
          w={300}
          h={170}
          amount={progress(at(2), 0.2, 0.4)}
          color={colors.violet}
        >
          <Txt y={-10} size={38}>
            Agent SDK
          </Txt>
          <Txt y={40} size={28} color={colors.mute}>
            ライブラリー
          </Txt>
        </Card>
        <Arrow
          from={{ x: 760, y: 280 }}
          to={{ x: 840, y: 280 }}
          color={colors.ink}
          draw={progress(at(3), 0, 0.4)}
        />
        <Card
          x={1010}
          y={280}
          w={300}
          h={170}
          amount={progress(at(3), 0.2, 0.4)}
          color={colors.blue}
        >
          <Txt y={14} size={38}>
            注文サポート
          </Txt>
        </Card>
      </DocWindow>
    </Stage>
  );
}
