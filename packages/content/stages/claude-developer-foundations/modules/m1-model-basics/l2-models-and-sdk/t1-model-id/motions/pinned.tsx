import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Arrow,
  colors,
  ids,
  IdTag,
  Label,
  Lines,
  progress,
  Snapshot,
  Stage,
  useBeats,
} from "./lib/shared";

export default function Pinned({ beats }: MotionProps) {
  const at = useBeats(beats);
  // 冒頭の問いを 2 文に分割。用語の文を除く通常の文は 5 文。
  const appears = progress(at(1));
  const returns = progress(at(2));
  const fixed = progress(at(3));
  const newId = progress(at(4));
  const wander = progress(at(1), 0.8, 1.2) * (1 - returns);
  return (
    <Stage>
      <Lines>
        <Arrow x1={220} y1={760} x2={1720} y2={760} color={colors.guide} />
        <line x1={540} y1={740} x2={540} y2={780} stroke={colors.current} strokeWidth={4} />
        <line
          x1={1380}
          y1={740}
          x2={1380}
          y2={780}
          stroke={colors.next}
          strokeWidth={4}
          opacity={appears}
        />
        <Arrow
          x1={540}
          y1={350}
          x2={540}
          y2={480}
          color={colors.current}
          opacity={1 - wander * 0.8}
        />
        <Arrow
          x1={540}
          y1={365}
          x2={540 + 770 * wander}
          y2={470}
          color={colors.guide}
          dashed
          opacity={appears * (1 - returns)}
        />
        <Arrow
          x1={565}
          y1={390}
          x2={1330}
          y2={465}
          color={colors.guide}
          dashed
          opacity={returns * 0.3}
        />
        <Arrow x1={1380} y1={350} x2={1380} y2={480} color={colors.next} opacity={newId} />
      </Lines>
      <IdTag x={230} y={270} value={ids.current} color={colors.current} />
      <Snapshot x={320} y={480} name="Claude Sonnet 4.6" color={colors.current} />
      <Snapshot x={1160} y={480} name="Claude Sonnet 5" color={colors.next} opacity={appears} />
      <IdTag x={1070} y={270} value={ids.next} color={colors.next} opacity={newId} />
      <Label x={700} y={165} style={{ opacity: returns, fontSize: 38 }}>
        自動では切り替わらない
      </Label>
      <Label x={285} y={675} color={colors.current} style={{ opacity: fixed }}>
        中身を固定した 1 つのバージョン
      </Label>
      <Label x={348} y={795}>
        いま使っているバージョン
      </Label>
      <Label x={1252} y={795} color={colors.next} style={{ opacity: appears }}>
        新しいバージョン
      </Label>
      <Label x={1700} y={795}>
        時間
      </Label>
    </Stage>
  );
}
