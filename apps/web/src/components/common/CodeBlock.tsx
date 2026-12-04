import { Fragment, type ReactNode, useMemo } from "react";
import { codeLanguage, type CodeSegment, highlightCode } from "@/lib/code-highlight";
import { cn } from "@/lib/utils";
// スライドと pptx で GitHub Light の配色をそろえる。
import "highlight.js/styles/github.css";

interface CodeBlockProps {
  code: string;
  filename?: string;
  language?: string;
  lineNumbers?: boolean;
  variant?: "card" | "bare";
  tone?: "auto" | "light";
  className?: string;
}

export function CodeBlock({
  code,
  filename,
  language,
  lineNumbers = false,
  variant = "card",
  tone = "auto",
  className,
}: CodeBlockProps) {
  const grammar = codeLanguage(filename, language);
  const lines = useMemo(
    () => highlightCode(code, { filename, language }),
    [code, filename, language],
  );
  return (
    <pre
      className={cn(
        "code-block",
        tone === "light" && "code-block-light",
        variant === "card" &&
          "overflow-auto rounded bg-sunken p-3 font-mono text-xs leading-relaxed",
        className,
      )}
    >
      <code className={cn("hljs", grammar && `language-${grammar}`)}>
        <CodeLines
          lines={lines}
          renderLine={
            lineNumbers
              ? (line, tokens) => (
                  <span className="block">
                    <span
                      aria-hidden="true"
                      className="mr-3 inline-block w-8 select-none text-right text-ink-4"
                    >
                      {line}
                    </span>
                    {tokens}
                  </span>
                )
              : undefined
          }
        />
      </code>
    </pre>
  );
}

export function CodeLines({
  lines,
  renderLine,
}: {
  lines: CodeSegment[][];
  renderLine?: (line: number, tokens: ReactNode) => ReactNode;
}) {
  return lines.map((segments, index) => {
    const line = index + 1;
    const tokens = segments.map(({ text, className }, tokenIndex) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: トークンの位置が同一性
      <span key={tokenIndex} className={className || undefined}>
        {text}
      </span>
    ));
    return (
      // biome-ignore lint/suspicious/noArrayIndexKey: 行番号が同一性
      <Fragment key={index}>
        {renderLine ? (
          renderLine(line, tokens)
        ) : (
          <>
            {line > 1 ? "\n" : null}
            {tokens}
          </>
        )}
      </Fragment>
    );
  });
}
