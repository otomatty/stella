// 文と動きの対応 (アプリを作る人)
// 0 「注文サポートのように、Claude でアプリを作るエンジニアがいます。」人と、注文サポートの画面が出る。
// 1 「その人のための資格が、Developer: Foundations です。」右に札と矢印。
// (「この資格を、Developer資格と呼びます。」は用語を重ねる文で、この部品の beats には入らない。以降の番号は beats の添字)
// 2 「訓練には、Claude API、ツール使用、エージェント開発が含まれます。」札の下に 3 つの項目。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Card, Chip, colors, Person, Txt } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function App({ beats }: MotionProps) {
  const at = useBeats(beats, [3.8, 3.4, 5.0]);
  return (
    <Stage>
      <Person x={330} y={880} scale={2.4} amount={progress(at(0), 0, 0.5)} />
      <Appear x={330} y={930} amount={progress(at(0), 0.2, 0.4)}>
        <Txt size={30} color={colors.mute}>
          エンジニア
        </Txt>
      </Appear>
      <Card x={900} y={500} w={400} h={600} amount={progress(at(0), 0.8, 0.5)} color={colors.blue}>
        <Txt y={-230} size={40} color={colors.blue}>
          注文サポート
        </Txt>
        <rect x={-150} y={-170} width={240} height={70} rx={16} fill={colors.blue} />
        <rect x={-100} y={-60} width={250} height={70} rx={16} fill={colors.gray} />
        <rect x={-150} y={40} width={300} height={70} rx={16} fill={colors.blue} />
        <rect x={-100} y={140} width={200} height={70} rx={16} fill={colors.gray} />
      </Card>
      <Arrow
        from={{ x: 1130, y: 500 }}
        to={{ x: 1290, y: 500 }}
        color={colors.violet}
        draw={progress(at(1), 0.2, 0.4)}
      />
      <Card
        x={1560}
        y={420}
        w={500}
        h={300}
        amount={progress(at(1), 0.3, 0.5)}
        color={colors.violet}
      >
        <Txt y={-30} size={60} color={colors.violet}>
          Developer
        </Txt>
        <Txt y={42} size={44} color={colors.mute}>
          Foundations
        </Txt>
      </Card>
      <Chip
        x={1560}
        y={680}
        font={36}
        text="Claude API"
        color={colors.blue}
        amount={progress(at(2), 0.3, 0.4)}
      />
      <Chip
        x={1560}
        y={770}
        font={36}
        text="ツール使用"
        color={colors.blue}
        amount={progress(at(2), 1.5, 0.4)}
      />
      <Chip
        x={1560}
        y={860}
        font={36}
        text="エージェント開発"
        color={colors.blue}
        amount={progress(at(2), 2.7, 0.4)}
      />
    </Stage>
  );
}
