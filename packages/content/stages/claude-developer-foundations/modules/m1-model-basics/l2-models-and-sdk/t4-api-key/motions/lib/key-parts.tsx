import { CodeLine, colors, Highlight, Label, mono } from "./shared";

export const keyText = "sk-ant-api03-...";
export const plainClient = "const client = new Anthropic();";
export const hardcodedClient = 'const client = new Anthropic({ apiKey: "sk-ant-api03-..." });';
export const officialCode = [
  "const client = new Anthropic({",
  '  apiKey: process.env["ANTHROPIC_API_KEY"], // 既定なので省ける',
  "});",
];

/** 環境変数の札は、導入と答えで同じ組版を使う。 */
export function EnvironmentTag({
  x,
  y,
  highlight = 0,
}: {
  x: number;
  y: number;
  highlight?: number;
}) {
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 650, height: 126 }}>
      <Label x={0} y={0} color={colors.env}>
        環境変数
      </Label>
      <div
        style={{
          position: "absolute",
          top: 62,
          width: 650,
          height: 64,
          border: `2px solid ${colors.guide}`,
          borderRadius: 6,
          boxSizing: "border-box",
        }}
      >
        <CodeLine x={22} y={15}>
          <Highlight amount={highlight} color={colors.env} padding={8}>
            ANTHROPIC_API_KEY
          </Highlight>
        </CodeLine>
        <CodeLine x={414} y={15} style={{ color: colors.secret }}>
          {keyText}
        </CodeLine>
      </div>
    </div>
  );
}

/** 公開のリポジトリは漏えいの流れと通知の流れで同じ箱を使う。 */
export function Repository({ x, y, danger = 0 }: { x: number; y: number; danger?: number }) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 380,
        height: 150,
        border: `2px solid ${colors.guide}`,
        borderRadius: 8,
        boxSizing: "border-box",
      }}
    >
      <Label x={38} y={20}>
        公開のリポジトリ
      </Label>
      <KeyTag x={70} y={83} />
      <div
        style={{
          position: "absolute",
          inset: -2,
          border: `3px solid ${colors.error}`,
          borderRadius: 8,
          opacity: danger,
        }}
      />
    </div>
  );
}

export function KeyTag({ x, y, crossed = 0 }: { x: number; y: number; crossed?: number }) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 236,
        height: 46,
        border: `2px solid ${colors.secret}`,
        borderRadius: 5,
        boxSizing: "border-box",
        fontFamily: mono,
        fontSize: 20,
        lineHeight: "42px",
        textAlign: "center",
        color: colors.secret,
        whiteSpace: "nowrap",
      }}
    >
      {keyText}
      <svg
        width={46}
        height={46}
        viewBox="0 0 46 46"
        style={{ position: "absolute", right: -66, top: -2, opacity: crossed }}
      >
        <path
          d="M 10 10 L 36 36 M 36 10 L 10 36"
          stroke={colors.error}
          strokeWidth={4}
          fill="none"
        />
      </svg>
    </div>
  );
}

export function Box({
  x,
  y,
  width = 230,
  text,
  color = colors.ink,
}: {
  x: number;
  y: number;
  width?: number;
  text: string;
  color?: string;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height: 120,
        border: `2px solid ${color}`,
        borderRadius: 8,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 30,
        whiteSpace: "nowrap",
        color,
      }}
    >
      {text}
    </div>
  );
}

export function HardcodedCode({
  x,
  y,
  highlight = 0,
}: {
  x: number;
  y: number;
  highlight?: number;
}) {
  return (
    <CodeLine x={x} y={y}>
      <span style={{ color: colors.sdk }}>const</span>
      {" client = "}
      <span style={{ color: colors.sdk }}>new</span>
      {" Anthropic({ apiKey: "}
      <Highlight amount={highlight} color={colors.secret}>
        <span style={{ color: colors.secret }}>{'"sk-ant-api03-..."'}</span>
      </Highlight>
      {" });"}
    </CodeLine>
  );
}
