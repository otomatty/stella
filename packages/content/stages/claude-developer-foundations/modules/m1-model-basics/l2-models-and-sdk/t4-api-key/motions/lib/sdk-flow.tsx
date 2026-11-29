import { Box, EnvironmentTag, keyText } from "./key-parts";
import { Arrow, CodeLine, colors, Label, Lines } from "./shared";

/** where-key の終端と env-var の冒頭は、同じ引数で同じ絵を出す。 */
export function SdkFlow({
  sent = 1,
  keyFocus = 1,
  question = 1,
  environment = 0,
  name = 0,
  read = 0,
  filled = 0,
  clean = 0,
}: {
  sent?: number;
  keyFocus?: number;
  question?: number;
  environment?: number;
  name?: number;
  read?: number;
  filled?: number;
  clean?: number;
}) {
  return (
    <>
      <Lines>
        <rect
          x={110}
          y={190}
          width={750}
          height={240}
          rx={8}
          fill="none"
          stroke={colors.guide}
          strokeWidth={2}
          strokeDasharray="10 8"
          opacity={environment}
        />
        <Arrow x1={840} y1={570} x2={840 + 770 * sent} y2={570} color={colors.sdk} opacity={sent} />
        <Arrow x1={476} y1={446} x2={476} y2={446 + 42 * read} color={colors.env} opacity={read} />
        <rect
          x={120}
          y={495}
          width={690}
          height={100}
          rx={6}
          fill="none"
          stroke={colors.success}
          strokeWidth={3}
          opacity={clean}
        />
      </Lines>
      <CodeLine x={140} y={515}>
        <span style={{ color: colors.sdk }}>const</span>
        {" client = "}
        <span style={{ color: colors.sdk }}>new</span>
        {" Anthropic"}
        <span style={{ position: "relative", display: "inline-block" }}>
          ()
          <span
            style={{
              position: "absolute",
              left: 0,
              top: "calc(100% + 4px)",
              width: "2ch",
              height: 3,
              background: colors.guide,
              opacity: question * (1 - read),
              pointerEvents: "none",
            }}
          />
        </span>
        ;
      </CodeLine>
      <CodeLine x={140} y={555}>
        <span style={{ color: colors.sdk }}>const</span>
        {" response = "}
        <span style={{ color: colors.sdk }}>await</span>
        {" client.messages.create(request);"}
      </CodeLine>
      <Box x={1640} y={510} width={210} text="Claude API" color={colors.sdk} />
      <div style={{ opacity: sent }}>
        <CodeLine x={930} y={488}>
          {"authorization: Bearer "}
          <span
            style={{
              display: "inline-block",
              position: "relative",
              paddingInline: 14,
              height: 36,
              verticalAlign: "middle",
              border: `2px solid ${colors.guide}`,
              borderRadius: 4,
            }}
          >
            <span style={{ visibility: "hidden" }}>{keyText}</span>
            <span
              style={{
                position: "absolute",
                inset: -2,
                border: `2px solid ${colors.secret}`,
                borderRadius: 4,
                opacity: keyFocus,
              }}
            />
            <span
              style={{
                position: "absolute",
                inset: 0,
                textAlign: "center",
                opacity: question * (1 - filled),
              }}
            >
              ?
            </span>
            <span
              style={{
                position: "absolute",
                left: 14,
                top: 2,
                color: colors.secret,
                opacity: filled,
              }}
            >
              {keyText}
            </span>
          </span>
        </CodeLine>
        <Label x={1190} y={420} color={colors.secret} style={{ opacity: keyFocus }}>
          API キー
        </Label>
      </div>
      <Label x={200} y={620} color={colors.ink} style={{ opacity: question * (1 - read * 0.65) }}>
        キーを渡していない
      </Label>
      <div style={{ opacity: environment }}>
        <Label x={140} y={205}>
          コードの外
        </Label>
        <EnvironmentTag x={150} y={275} highlight={name} />
      </div>
      <Label x={530} y={446} color={colors.env} style={{ opacity: read }}>
        自動で読む
      </Label>
      <Label x={200} y={700} color={colors.success} style={{ opacity: clean }}>
        キーの文字列なし
      </Label>
    </>
  );
}
