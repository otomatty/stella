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

function named(source: string, name: string) {
  for (const item of parseSync("answer.ts", source).program.body) {
    const decl = item.type === "ExportNamedDeclaration" ? item.declaration : item;
    if (
      (decl?.type === "ClassDeclaration" || decl?.type === "TSInterfaceDeclaration") &&
      decl.id?.name === name
    ) {
      return decl;
    }
  }
  throw new Error(`${name} の宣言を確認してください`);
}
export function contract(source: string, name: string, base?: string) {
  const decl = named(source, name);
  return (
    decl.type === "TSInterfaceDeclaration" &&
    (base === undefined ||
      decl.extends.some(
        (item) => item.expression.type === "Identifier" && item.expression.name === base,
      ))
  );
}
export function concrete(source: string, name: string) {
  const decl = named(source, name);
  if (decl.type !== "ClassDeclaration") {
    throw new Error(`${name} はクラスで宣言してください`);
  }
  const fields = decl.body.body.flatMap((member) => {
    if (member.type === "PropertyDefinition") {
      return [{ access: member.accessibility, readonly: member.readonly }];
    }
    if (member.type !== "MethodDefinition" || member.kind !== "constructor") {
      return [];
    }
    return member.value.params.flatMap((p) =>
      p.type === "TSParameterProperty" ? [{ access: p.accessibility, readonly: p.readonly }] : [],
    );
  });
  return {
    parent: decl.superClass?.type === "Identifier" ? decl.superClass.name : undefined,
    interfaces: (decl.implements ?? []).map((item) =>
      item.expression.type === "Identifier" ? item.expression.name : "",
    ),
    privateFields: fields.filter((f) => f.access === "private").length,
    protectedReadonly: fields.some((f) => f.access === "protected" && f.readonly === true),
  };
}

export function usesSuper(source: string, owner: string, method: string) {
  const decl = named(source, owner);
  if (decl.type !== "ClassDeclaration") {
    return false;
  }
  return decl.body.body.some(
    (item) =>
      item.type === "MethodDefinition" &&
      item.key.type === "Identifier" &&
      item.key.name === method &&
      nodes(item.value.body, "CallExpression").some((c) =>
        nodes(c.callee, "MemberExpression").some(
          (m) =>
            m === c.callee &&
            nodes(m.object, "Super").length === 1 &&
            nodes(m.property, "Identifier").some((id) => id.name === method),
        ),
      ),
  );
}
