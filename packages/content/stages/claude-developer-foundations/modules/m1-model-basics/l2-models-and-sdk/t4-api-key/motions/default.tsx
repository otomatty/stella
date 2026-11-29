import type { MotionProps } from "../../../../../../../remotion/motions";
import { officialCode } from "./lib/key-parts";
import { CodeLine, colors, Highlight, Label, progress, Stage, useBeats } from "./lib/shared";

export default function DefaultKey({ beats }: MotionProps) {
  const at = useBeats(beats);
  const dim = progress(at(1));
  const collapse = progress(at(2), 0, 0.8);
  return (
    <Stage>
      <div
        style={{
          position: "absolute",
          left: 300,
          top: 350,
          width: 1320,
          height: 250 - collapse * 115,
          border: `2px solid ${colors.guide}`,
          borderRadius: 8,
        }}
      />
      <Label x={330} y={365} style={{ fontSize: 22 }}>
        support.ts
      </Label>
      <CodeLine x={340} y={435}>
        <span style={{ color: colors.sdk }}>const</span>
        {" client = "}
        <span style={{ color: colors.sdk }}>new</span>
        {" Anthropic("}
        <span
          style={{
            display: "inline-block",
            width: `${1 - collapse}ch`,
            overflow: "hidden",
            verticalAlign: "bottom",
            color: dim > 0 ? colors.guide : colors.ink,
            opacity: 1 - collapse,
          }}
        >
          {"{"}
        </span>
        <span style={{ opacity: collapse }}>{");"}</span>
      </CodeLine>
      <CodeLine x={340} y={475 - collapse * 40} style={{ opacity: 1 - collapse }}>
        <span style={{ color: dim > 0 ? colors.guide : colors.ink }}>
          {"  apiKey: "}
          <Highlight amount={progress(at(0)) * (1 - dim)} color={colors.env}>
            {'process.env["ANTHROPIC_API_KEY"]'}
          </Highlight>
          {", "}
        </span>
        <Highlight amount={dim} color={colors.env}>
          <span style={{ color: colors.env }}>{"// 既定なので省ける"}</span>
        </Highlight>
      </CodeLine>
      <CodeLine
        x={340}
        y={515 - collapse * 80}
        style={{ color: dim > 0 ? colors.guide : colors.ink, opacity: 1 - collapse }}
      >
        {"});"}
      </CodeLine>
      <div style={{ opacity: collapse * 0.45 }}>
        <Label x={340} y={600} color={colors.guide} style={{ fontSize: 20 }}>
          省く前
        </Label>
        {officialCode.map((line, index) => (
          <CodeLine key={line} x={340} y={650 + index * 30} style={{ fontSize: 18 }}>
            {line}
          </CodeLine>
        ))}
      </div>
    </Stage>
  );
}
