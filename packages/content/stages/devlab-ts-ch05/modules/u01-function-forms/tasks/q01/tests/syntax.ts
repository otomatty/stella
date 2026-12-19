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

export function functionKind(text: string, name: string) {
  for (const item of parseSync("answer.ts", text).program.body) {
    const decl = item.type === "ExportNamedDeclaration" ? item.declaration : item;
    const fn =
      decl?.type === "FunctionDeclaration" && decl.id?.name === name
        ? decl
        : decl?.type === "VariableDeclaration" && decl.kind === "const"
          ? decl.declarations.find((v) => v.id.type === "Identifier" && v.id.name === name)?.init
          : undefined;
    if (
      fn?.type === "FunctionDeclaration" ||
      fn?.type === "FunctionExpression" ||
      fn?.type === "ArrowFunctionExpression"
    ) {
      if (!fn.returnType || fn.params.some((p) => nodes(p, "TSTypeAnnotation").length === 0)) {
        throw new Error(`${name} の引数と戻り値に型注釈を付けてください`);
      }
      return { kind: fn.type, block: fn.body?.type === "BlockStatement" };
    }
  }
  throw new Error(`${name} の宣言を確認してください`);
}
