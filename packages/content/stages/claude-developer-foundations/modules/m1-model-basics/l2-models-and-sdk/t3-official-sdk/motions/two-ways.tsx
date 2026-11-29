import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, colors, Label, Lines, mono, progress, Stage, useBeats } from "./lib/shared";

export default function TwoWays({ beats }: MotionProps) {
  const at = useBeats(beats);
  const http = progress(at(1));
  const sdk = progress(at(2));
  // 最後の用語の文は beats に入らない。動きは通常の文内に終える。
  return (
    <Stage>
      <Lines>
        <rect
          x={130}
          y={395}
          width={340}
          height={180}
          rx={12}
          fill="none"
          stroke={colors.ink}
          strokeWidth={3}
        />
        <rect
          x={1430}
          y={395}
          width={360}
          height={180}
          rx={12}
          fill="none"
          stroke={colors.ink}
          strokeWidth={3}
        />
        <g opacity={http} stroke={colors.http} strokeWidth={4} fill="none">
          <path d="M 470 440 H 570 V 310 H 1340 V 440 H 1390" />
        </g>
        <Arrow x1={1390} y1={440} x2={1430} y2={440} color={colors.http} opacity={http} />
        <g opacity={sdk} stroke={colors.sdk} strokeWidth={4} fill="none">
          <path d="M 470 530 H 570 V 680 H 780" />
          <path d="M 1140 680 H 1340 V 530 H 1390" />
          <rect x={780} y={625} width={360} height={110} rx={10} />
        </g>
        <Arrow x1={1390} y1={530} x2={1430} y2={530} color={colors.sdk} opacity={sdk} />
      </Lines>
      <Label x={192} y={457} style={{ fontSize: 36 }}>
        注文サポート
      </Label>
      <Label x={1505} y={430} style={{ fontSize: 36 }}>
        Claude API
      </Label>
      <Label x={1490} y={501} style={{ fontFamily: mono, fontSize: 20 }}>
        api.anthropic.com
      </Label>
      <Label x={790} y={245} color={colors.http} style={{ opacity: http, fontSize: 36 }}>
        HTTP を自分で書く
      </Label>
      <Label x={875} y={651} color={colors.sdk} style={{ opacity: sdk, fontSize: 36 }}>
        公式 SDK
      </Label>
    </Stage>
  );
}
