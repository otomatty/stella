import { describe, expect, it } from "vitest";
import { codeLanguage, highlightCode, MAX_HIGHLIGHT_CHARS } from "./code-highlight";

describe("コードのハイライト", () => {
  it("HTMLのタグ・属性・属性値を区別し、入力をそのまま保つ", () => {
    const code = '<!doctype html>\n<h1 class="title">はじめてのページ</h1>\n';
    const lines = highlightCode(code, { filename: "index.html" });
    expect(lines.flat().some((part) => part.className.includes("hljs-name"))).toBe(true);
    expect(lines.flat().some((part) => part.className.includes("hljs-attr"))).toBe(true);
    expect(lines.flat().some((part) => part.className.includes("hljs-string"))).toBe(true);
    expect(lines.map((line) => line.map((part) => part.text).join("")).join("\n")).toBe(code);
  });
  it("複数行コメントが続く行もコメントとして色分けする", () => {
    const lines = highlightCode("/* 最初\n続き */\nconst value = 1;", { filename: "main.ts" });
    expect(lines[1]?.some((part) => part.className.includes("hljs-comment"))).toBe(true);
    expect(lines[2]?.some((part) => part.className.includes("hljs-keyword"))).toBe(true);
  });
  it("JSX・CSS・SQL・Pythonなどを拡張子で選ぶ", () => {
    expect(codeLanguage("App.tsx")).toBe("typescript");
    expect(codeLanguage("App.jsx")).toBe("javascript");
    expect(codeLanguage("styles.CSS")).toBe("css");
    expect(codeLanguage("query.sql")).toBe("sql");
    expect(codeLanguage("main.py")).toBe("python");
    expect(codeLanguage("setup.ps1")).toBe("powershell");
    expect(codeLanguage("src.js/README")).toBeUndefined();
  });
  it.each([
    ["ts", "typescript"],
    ["typescript", "typescript"],
    ["javascript", "javascript"],
    ["python", "python"],
    ["shell", "bash"],
    ["sh", "bash"],
    ["zsh", "bash"],
    ["console", "bash"],
    ["ps1", "powershell"],
    ["powershell", "powershell"],
    ["apex", "java"],
    ["java", "java"],
    ["html", "xml"],
  ])("明示された言語 %s を %s として扱う", (language, grammar) => {
    expect(codeLanguage("index.html", language)).toBe(grammar);
  });
  it.each([
    ["powershell", "if ($true) { return 1 }"],
    ["apex", "public class Example {}"],
  ])("%s のキーワードを色分けする", (language, code) => {
    expect(highlightCode(code, { language }).flat()).toContainEqual({
      text: code.split(" ")[0],
      className: "hljs-keyword",
    });
  });
  it.each(["text", "plaintext", "txt", "unknown", "constructor"])(
    "ファイル名で言語を判定できても、明示された %s は色分けしない",
    (language) => {
      const code = "const value = 1;";
      expect(codeLanguage("main.ts", language)).toBeUndefined();
      expect(highlightCode(code, { filename: "main.ts", language })).toEqual([
        [{ text: code, className: "" }],
      ]);
    },
  );
  it("ファイル名より明示された言語で解析する", () => {
    const lines = highlightCode("const value = 1;", { filename: "index.html", language: "js" });
    expect(lines[0]).toContainEqual({ text: "const", className: "hljs-keyword" });
  });
  it("未対応のファイルと大きなコードは、内容と行番号を保って表示する", () => {
    expect(highlightCode("<script>\n</script>", { filename: "notes.txt" })).toEqual([
      [{ text: "<script>", className: "" }],
      [{ text: "</script>", className: "" }],
    ]);
    const lines = highlightCode("x".repeat(MAX_HIGHLIGHT_CHARS + 1), { filename: "large.js" });
    expect(lines[0]?.[0]?.className).toBe("");
  });
});
