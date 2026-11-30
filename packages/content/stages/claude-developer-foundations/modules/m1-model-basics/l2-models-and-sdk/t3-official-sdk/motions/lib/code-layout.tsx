import { CodeLine, colors, Highlight, Label, lineHeight, Lines } from "./shared";

export const requestPosition = { x: 480, y: 220 };
export const columns = { http: 70, sdk: 1100, y: 510 };
export const call = "const response = await client.messages.create(request);";
const requestLines = [
  "const request = {",
  '  model: "claude-opus-5-5",',
  "  max_tokens: 1024,",
  '  messages: [{ role: "user", content: "注文した本がまだ届きません" }],',
  "};",
];
const httpLines = [
  'const res = await fetch("https://api.anthropic.com/v1/messages", {',
  '  method: "POST",',
  "  headers: {",
  // biome-ignore lint/suspicious/noTemplateCurlyInString: 実行せず画面に表示するコードの綴り。
  "    authorization: `Bearer ${apiKey}`,",
  '    "anthropic-version": "2026-10-21",',
  '    "content-type": "application/json",',
  "  },",
  "  body: JSON.stringify(request),",
  "});",
  "const response = await res.json();",
];
const comments = ["// どのエラーで送り直すか", "// 何回まで送るか", "// どれだけ待つか"];

export function RequestCode({
  highlight = 0,
  typed = false,
  typeHighlight = 0,
  typo = 0,
  strike = 0,
  error = 0,
  position = requestPosition,
}: {
  highlight?: number;
  typed?: boolean;
  typeHighlight?: number;
  typo?: number;
  strike?: number;
  error?: number;
  position?: { x: number; y: number };
}) {
  return (
    <>
      {requestLines.map((line, index) => (
        <CodeLine key={line} x={position.x} y={position.y + index * lineHeight}>
          {index === 0 ? (
            <>
              const <Highlight amount={highlight}>request</Highlight>
              {typed ? (
                <>
                  :{" "}
                  <Highlight amount={typeHighlight} color={colors.sdk}>
                    Anthropic.MessageCreateParams
                  </Highlight>
                </>
              ) : null}
              {" = {"}
            </>
          ) : index === 2 && typed ? (
            <>
              {"  "}
              <span
                style={{
                  textDecorationLine: error > 0 ? "underline" : "none",
                  textDecorationStyle: "wavy",
                  textDecorationColor: colors.error,
                  textDecorationThickness: 2,
                  textUnderlineOffset: 5,
                }}
              >
                max_token
              </span>
              <span
                style={{
                  display: "inline-block",
                  position: "relative",
                  width: `${1 - typo}ch`,
                  opacity: 1 - typo,
                  overflow: "hidden",
                  verticalAlign: "bottom",
                  color: strike > 0 ? colors.error : colors.ink,
                }}
              >
                s
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    top: "50%",
                    width: `${strike * 100}%`,
                    borderTop: `2px solid ${colors.error}`,
                  }}
                />
              </span>
              {": 1024,"}
            </>
          ) : (
            line
          )}
        </CodeLine>
      ))}
    </>
  );
}

/** 3 場面で配置を共有し、ヘッダーは根拠を示す headers で初めて開く。 */
export function CodeComparison({
  requestHighlight = 0,
  headerExpansion = 1,
  headers = 0,
  sdk = 0,
  retry = 0,
  decisions = [0, 0, 0],
}: {
  requestHighlight?: number;
  headerExpansion?: number;
  headers?: number;
  sdk?: number;
  retry?: number;
  decisions?: number[];
}) {
  return (
    <>
      <RequestCode highlight={requestHighlight} />
      <Lines>
        <rect
          x={110}
          y={597}
          width={440}
          height={96}
          rx={4}
          fill="none"
          stroke={colors.http}
          strokeWidth={2}
          opacity={headers}
        />
        <rect
          x={50}
          y={497}
          width={990}
          height={315 + retry * 122}
          rx={8}
          fill="none"
          stroke={colors.http}
          strokeWidth={3}
          strokeDasharray="10 8"
          opacity={retry}
        />
      </Lines>
      <Label x={columns.http} y={450} color={colors.http}>
        HTTP を自分で書く
      </Label>
      <Label x={columns.sdk} y={450} color={colors.sdk}>
        公式 SDK
      </Label>
      {httpLines.slice(0, 3).map((line, index) => (
        <CodeLine key={line} x={columns.http} y={columns.y + index * lineHeight}>
          {index === 0 ? (
            <Highlight color={colors.http} amount={headers}>
              {line}
            </Highlight>
          ) : index === 2 && headerExpansion === 0 ? (
            <>
              {"  headers: { "}
              <span style={{ color: colors.guide }}>…</span>
              {" },"}
            </>
          ) : (
            line
          )}
        </CodeLine>
      ))}
      {headerExpansion > 0 ? (
        <div
          style={{
            position: "absolute",
            left: columns.http,
            top: columns.y + 3 * lineHeight,
            width: 980,
            height: 4 * lineHeight * headerExpansion,
            overflow: "hidden",
          }}
        >
          {httpLines.slice(3, 7).map((line, index) => (
            <CodeLine key={line} x={0} y={index * lineHeight}>
              {line}
            </CodeLine>
          ))}
        </div>
      ) : null}
      {httpLines.slice(7).map((line, index) => (
        <CodeLine
          key={line}
          x={columns.http}
          y={columns.y + (3 + 4 * headerExpansion + index) * lineHeight}
        >
          {index === 0 ? (
            <>
              {"  body: JSON.stringify("}
              <Highlight amount={requestHighlight}>request</Highlight>
              {"),"}
            </>
          ) : (
            line
          )}
        </CodeLine>
      ))}
      <Label x={900} y={505} color={colors.http} style={{ opacity: headers }}>
        送り先
      </Label>
      <Label x={590} y={625} color={colors.http} style={{ opacity: headers }}>
        ヘッダー 3 つ
      </Label>
      <CodeLine x={columns.sdk} y={columns.y}>
        import Anthropic from "@anthropic-ai/sdk";
      </CodeLine>
      <CodeLine x={columns.sdk} y={columns.y + 2 * lineHeight}>
        const client = new Anthropic();
      </CodeLine>
      <CodeLine x={columns.sdk} y={columns.y + 3 * lineHeight}>
        {"const response = await "}
        <Highlight amount={sdk} color={colors.sdk}>
          {"client.messages.create("}
          <Highlight amount={requestHighlight}>request</Highlight>
          {")"}
        </Highlight>
        ;
      </CodeLine>
      <Label
        x={columns.sdk}
        y={675}
        color={colors.sdk}
        style={{ fontSize: 26, opacity: sdk * (1 - retry) }}
      >
        URL とヘッダーは SDK が付ける
      </Label>
      <Label x={columns.sdk} y={735} color={colors.sdk} style={{ opacity: retry }}>
        SDK が引き受ける
      </Label>
      {comments.map((comment, index) => (
        <CodeLine
          key={comment}
          x={columns.http + 24}
          y={830 + index * lineHeight}
          style={{ color: colors.http, opacity: decisions[index] }}
        >
          {comment}
        </CodeLine>
      ))}
    </>
  );
}
