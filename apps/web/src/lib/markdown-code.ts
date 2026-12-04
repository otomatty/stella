import type { ExtraProps } from "react-markdown";

/** react-markdown が作った pre から、コードとフェンスの言語を取り出す。 */
export function markdownCode(pre: ExtraProps["node"]) {
  const code = pre?.children.find((child) => child.type === "element" && child.tagName === "code");
  if (code?.type !== "element") return undefined;

  const classes = code.properties.className;
  const className = Array.isArray(classes) ? classes.join(" ") : classes;
  const language =
    typeof className === "string" ? /(?:^|\s)language-(\S+)/.exec(className)?.[1] : undefined;
  const text = code.children.map((child) => (child.type === "text" ? child.value : "")).join("");
  // Markdown の変換時に付く末尾の改行を 1 つだけ落とす。
  return { code: text.endsWith("\n") ? text.slice(0, -1) : text, language };
}
