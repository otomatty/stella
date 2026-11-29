import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Arrow,
  colors,
  ids,
  IdTag,
  Label,
  Lines,
  progress,
  Request,
  Stage,
  useBeats,
} from "./lib/shared";

export default function Lifecycle({ beats }: MotionProps) {
  const at = useBeats(beats);
  const strike = progress(at(0), 0.2);
  const replacement = progress(at(0), 1.0);
  const schedule = progress(at(1));
  return (
    <Stage>
      <Request y={190} strike={strike} replacement={replacement} />
      <Label x={840} y={530} color={colors.next} style={{ opacity: replacement }}>
        自分で ID を書き換える
      </Label>
      <div style={{ opacity: schedule }}>
        <Lines>
          <Arrow x1={840} y1={640} x2={1760} y2={640} color={colors.guide} />
          <line x1={840} y1={735} x2={1350} y2={735} stroke={colors.current} strokeWidth={5} />
          <line x1={990} y1={850} x2={1550} y2={850} stroke={colors.next} strokeWidth={5} />
          <path d="M1350 708 V762 M1550 823 V877" stroke={colors.end} strokeWidth={7} />
        </Lines>
        <IdTag x={150} y={695} value={ids.current} color={colors.current} />
        <IdTag x={150} y={810} value={ids.next} color={colors.next} />
        <Label x={1390} y={709} color={colors.end}>
          提供の終わり
        </Label>
        <Label x={1590} y={824} color={colors.end}>
          提供の終わり
        </Label>
        <Label x={1690} y={570}>
          時間
        </Label>
        <Label x={1450} y={915} style={{ fontSize: 24 }}>
          図は簡略化しています
        </Label>
      </div>
    </Stage>
  );
}
