import type { MotionProps } from "../../../../../../../remotion/motions";
import { Box, HardcodedCode, Repository } from "./lib/key-parts";
import { Arrow, colors, Label, Lines, progress, Stage, useBeats } from "./lib/shared";

export default function Hardcoded({ beats }: MotionProps) {
  const at = useBeats(beats);
  const committed = progress(at(1));
  const used = progress(at(2));
  const leaked = progress(at(3));
  return (
    <Stage>
      <HardcodedCode x={280} y={270} highlight={progress(at(0))} />
      <Label x={730} y={330} color={colors.secret} style={{ opacity: progress(at(0)) }}>
        キーの文字列
      </Label>
      <div style={{ opacity: committed }}>
        <Lines>
          <Arrow x1={420} y1={575} x2={620} y2={575} opacity={committed} />
          <Arrow x1={1060} y1={575} x2={1180} y2={575} opacity={committed} />
          {[1230, 1320, 1410].map((x) => (
            <g key={x} fill={colors.guide}>
              <circle cx={x} cy={540} r={20} />
              <path
                d={`M ${x - 34} 596 Q ${x - 34} 566 ${x} 566 Q ${x + 34} 566 ${x + 34} 596 Z`}
              />
            </g>
          ))}
        </Lines>
        <Box x={150} y={515} width={240} text="support.ts" />
        <Label x={450} y={510}>
          コミット
        </Label>
        <Repository x={650} y={500} danger={leaked} />
        <Label x={1190} y={635}>
          だれでも読める
        </Label>
      </div>
      <div style={{ opacity: used }}>
        <Lines>
          <path d="M 1450 575 H 1580 V 680" stroke={colors.error} strokeWidth={3} fill="none" />
          <Arrow x1={1580} y1={680} x2={1580} y2={710} color={colors.error} />
        </Lines>
        <Box x={1480} y={740} width={260} text="Claude API" color={colors.sdk} />
        <Label x={1120} y={890} color={colors.error}>
          料金はあなたのアカウントに
        </Label>
      </div>
      <Label x={700} y={430} color={colors.error} style={{ opacity: leaked }}>
        よくある漏れ方
      </Label>
    </Stage>
  );
}
