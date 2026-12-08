// 文と動きの対応 (場面 → やりたいこと → 問い。1 つのイラスト)
// 0 「在庫レポートの Skill とフックを、二つのリポジトリにコピーしています。」2 つのリポジトリの枠に、紫の紙 (Skill) と琥珀の札 (フック) が出る。
// 1 「一方のリポジトリで、Skill の手順を直しました。」左の紙にピンクの印。
// 2 「もう一方のコピーは、古い手順のままです。」右の紙が薄くなり「古い手順」の札。
// 3 「どちらのリポジトリにも、同じ最新の一式を届けたいと思います。」上に「最新の一式」の札と、2 つの枠へ向かう矢印。
// 4 「どうすればよいでしょうか。」2 つの枠の間にピンクの「?」。
//
// 主な矩形 [x, y, 幅, 高さ]: 左の枠 [280,330,560,460]、右の枠 [1080,330,560,460]。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, colors, Pill, QuestionMark } from "./lib/parts";
import { RepoBox } from "./lib/plugin-parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Copies({ beats }: MotionProps) {
  const at = useBeats(beats, [4.2, 2.8, 2.8, 3.8, 1.6]);
  const show = progress(at(0), 0.3, 0.5);
  return (
    <Stage>
      <RepoBox
        x={560}
        y={620}
        title="注文サポート"
        amount={show}
        skill={show}
        hook={progress(at(0), 1.0, 0.4)}
        edited={progress(at(1), 0.3, 0.4)}
      />
      <RepoBox
        x={1360}
        y={620}
        title="配送管理"
        amount={show}
        skill={show}
        hook={progress(at(0), 1.3, 0.4)}
        stale={progress(at(2), 0.3, 0.4)}
      />
      <Pill
        x={960}
        y={230}
        text="最新の一式"
        font={34}
        fill={colors.blue}
        color="white"
        amount={progress(at(3), 0.2, 0.4)}
      />
      <Arrow
        from={{ x: 880, y: 262 }}
        to={{ x: 640, y: 372 }}
        draw={progress(at(3), 0.8, 0.5)}
        color={colors.blue}
      />
      <Arrow
        from={{ x: 1040, y: 262 }}
        to={{ x: 1280, y: 372 }}
        draw={progress(at(3), 1.2, 0.5)}
        color={colors.blue}
      />
      <QuestionMark x={960} y={690} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
