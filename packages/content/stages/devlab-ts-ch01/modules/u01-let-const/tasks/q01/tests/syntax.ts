/// <reference types="vite/client" />
// 文字列やコメントを数えず、指定した関数の構文だけを見る。
import { parseSync } from "rolldown/utils";

export function declaration(text: string, name: string) {
  for (const item of parseSync("answer.ts", text).program.body) {
    const fn = item.type === "ExportNamedDeclaration" ? item.declaration : item;
    if (fn?.type === "FunctionDeclaration" && fn.id?.name === name) {
      return fn;
    }
  }
  throw new Error(`関数 ${name} を function で宣言してください`);
}

type AstNode = { type: string; [name: string]: unknown };

export function nodes(root: unknown, kind: string): AstNode[] {
  const result: AstNode[] = [];
  function walk(node: unknown): void {
    if (Array.isArray(node)) {
      for (const child of node) {
        walk(child);
      }
      return;
    }
    if (
      node === null ||
      typeof node !== "object" ||
      !("type" in node) ||
      typeof node.type !== "string"
    ) {
      return;
    }
    if (node.type === kind) {
      result.push(node as AstNode);
    }
    if (
      node.type === "FunctionDeclaration" ||
      node.type === "ArrowFunctionExpression" ||
      node.type === "FunctionExpression"
    ) {
      return;
    }
    for (const child of Object.values(node)) {
      walk(child);
    }
  }
  walk(root);
  return result;
}

/** ループ変数の増減だけでは、合計などの更新として数えない。 */
export function updatedVariables(body: unknown) {
  const loopHeads = nodes(body, "ForStatement").map((loop) => loop.init);
  const names = nodes(body, "VariableDeclaration")
    .filter((d) => d.kind === "let" && !loopHeads.includes(d))
    .flatMap((d) => nodes(d.declarations, "VariableDeclarator"))
    .flatMap((d) => nodes(d.id, "Identifier"))
    .map((id) => id.name);
  const written = [
    ...nodes(body, "AssignmentExpression").map((a) => a.left),
    ...nodes(body, "UpdateExpression").map((u) => u.argument),
  ];
  return new Set(
    written
      .flatMap((a) => nodes(a, "Identifier"))
      .map((x) => x.name)
      .filter((n) => names.includes(n)),
  );
}

export function usedConstants(body: unknown) {
  const constants = nodes(body, "VariableDeclaration")
    .filter((d) => d.kind === "const")
    .flatMap((d) => nodes(d.declarations, "VariableDeclarator"))
    .filter((d) => d.init !== null && d.init !== undefined)
    .flatMap((d) => nodes(d.id, "Identifier"));
  const ids = nodes(body, "Identifier");
  return constants.filter((c) => ids.some((id) => id !== c && id.name === c.name)).length;
}
