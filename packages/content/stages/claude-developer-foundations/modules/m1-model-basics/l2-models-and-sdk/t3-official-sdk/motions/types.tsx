import type { MotionProps } from "../../../../../../../remotion/motions";
import { RequestCode } from "./lib/code-layout";
import {
  colors,
  IllustrationNote,
  Label,
  Lines,
  mono,
  progress,
  Stage,
  useBeats,
} from "./lib/shared";

const position = { x: 350, y: 410 };

export default function Types({ beats }: MotionProps) {
  const at = useBeats(beats);
  const typed = progress(at(0));
  const strike = progress(at(1), 0.5, 0.4);
  const typo = progress(at(1), 1.2, 0.6);
  const error = progress(at(3));
  return (
    <Stage>
      <Lines>
        <rect
          x={310}
          y={330}
          width={1300}
          height={300}
          rx={8}
          fill="none"
          stroke={colors.guide}
          strokeWidth={2}
        />
        <line x1={310} y1={382} x2={1610} y2={382} stroke={colors.guide} strokeWidth={2} />
        <line
          x1={600}
          y1={485}
          x2={1260}
          y2={485}
          stroke={colors.error}
          strokeWidth={2}
          opacity={error}
        />
      </Lines>
      <Label x={340} y={340} color={colors.http} style={{ fontFamily: mono, fontSize: 20 }}>
        support.ts
      </Label>
      <RequestCode
        typed
        position={position}
        typeHighlight={typed}
        strike={strike}
        typo={typo}
        error={error}
      />
      <Label x={980} y={403} color={colors.sdk} style={{ opacity: typed, fontSize: 26 }}>
        SDK の型
      </Label>
      <Label
        x={position.x}
        y={580}
        color={colors.http}
        style={{ opacity: typo * 0.6, fontSize: 24 }}
      >
        max_tokens の s が抜けた
      </Label>
      <Label
        x={1280}
        y={456}
        color={colors.error}
        style={{
          opacity: error,
          border: `2px solid ${colors.error}`,
          borderRadius: 8,
          padding: "8px 18px",
          fontSize: 26,
          background: "white",
        }}
      >
        <svg
          width={22}
          height={22}
          viewBox="0 0 22 22"
          style={{ position: "absolute", left: -21, top: 16 }}
        >
          <path d="M 22 1 L 2 11 L 22 21" fill="white" stroke={colors.error} strokeWidth={2} />
        </svg>
        型にない項目です
      </Label>
      <IllustrationNote />
    </Stage>
  );
}
