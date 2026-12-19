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

export function typeOperators(source: string, name: string) {
  const tags = new Set<string>();
  for (const item of parseSync("answer.ts", source).program.body) {
    const decl = item.type === "ExportNamedDeclaration" ? item.declaration : item;
    if (
      (decl?.type !== "TSTypeAliasDeclaration" && decl?.type !== "FunctionDeclaration") ||
      decl.id?.name !== name
    ) {
      continue;
    }
    const root =
      decl.type === "TSTypeAliasDeclaration"
        ? decl.typeAnnotation
        : [decl.typeParameters, decl.params, decl.returnType];
    for (const q of nodes(root, "TSTypeQuery")) {
      for (const key of nodes(q.exprName, "Identifier")) {
        tags.add(`typeof ${String(key.name)}`);
      }
    }
    for (const r of nodes(root, "TSTypeReference")) {
      for (const id of nodes(r.typeName, "Identifier")) {
        tags.add(String(id.name));
      }
    }
    for (const op of nodes(root, "TSTypeOperator")) {
      tags.add(String(op.operator));
    }
    if (nodes(root, "TSIndexedAccessType").length > 0) {
      tags.add("[]");
    }
  }
  return [...tags];
}
