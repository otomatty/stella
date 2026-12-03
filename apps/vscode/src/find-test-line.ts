const QUOTES = ['"', "'", "`"];
function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** テストの題が書かれた最初の行 (0 始まり)。 */
export function findTestLine(source: string, testName: string): number | undefined {
  const title = testName.split(" › ").at(-1);
  if (!title || !source) return undefined;

  const quotedTitle = new RegExp(
    QUOTES.map((quote) => {
      const body = Array.from(title, (character) => {
        if (character === quote || character === "\\") return `\\\\${escapeRegExp(character)}`;
        if (QUOTES.includes(character)) return `(?:\\\\)?${character}`;
        return escapeRegExp(character);
      }).join("");
      return `(?<!\\\\)${quote}${body}${quote}`;
    }).join("|"),
  );
  const lines = source.split(/\r\n?|\n/);
  const quotedLine = lines.findIndex((line) => quotedTitle.test(line));
  return quotedLine === -1 ? undefined : quotedLine;
}
