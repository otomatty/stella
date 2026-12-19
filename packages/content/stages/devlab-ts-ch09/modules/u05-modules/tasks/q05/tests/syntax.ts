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

/** コメントや関数名の一致ではなく、読み込み元・公開元と名前の対応を調べる。 */
export function bindings(source: string) {
  const result: string[] = [];
  const shared = "./shared/q05-modules.lib";
  const body = parseSync("answer.ts", source).program.body;
  if (
    body.length > 0 &&
    body.every(
      (d) =>
        d.type === "ExportAllDeclaration" ||
        (d.type === "ExportNamedDeclaration" && d.source !== null && d.source !== undefined),
    )
  ) {
    result.push("only reexports");
  }
  for (const d of body) {
    if (d.type === "ImportDeclaration") {
      for (const s of d.specifiers) {
        const name =
          s.type === "ImportDefaultSpecifier"
            ? "default"
            : s.type === "ImportNamespaceSpecifier"
              ? "*"
              : s.imported.type === "Identifier"
                ? s.imported.name
                : s.imported.value;
        const typeOnly =
          d.importKind === "type" || (s.type === "ImportSpecifier" && s.importKind === "type");
        result.push(`from ${d.source.value} ${name}`);
        if (d.source.value === shared) {
          const key = `import ${typeOnly ? "type " : ""}${name}`;
          result.push(key, `${key} ${s.local.name}`);
        }
      }
    }
    if (d.type === "ExportNamedDeclaration") {
      const decl = d.declaration;
      if (decl?.type === "VariableDeclaration") {
        for (const v of decl.declarations) {
          if (v.id.type === "Identifier") {
            result.push(`export ${v.id.name}`);
            if (decl.kind === "const" && v.init?.type === "ArrowFunctionExpression") {
              result.push(`arrow ${v.id.name}`);
            }
          }
        }
      }
      if (
        (decl?.type === "FunctionDeclaration" ||
          decl?.type === "ClassDeclaration" ||
          decl?.type === "TSTypeAliasDeclaration") &&
        decl.id
      ) {
        result.push(`export ${decl.id.name}`);
      }
      const localNames: string[] = [];
      if (d.source) {
        result.push(`via ${d.source.value}`);
      }
      for (const s of d.specifiers) {
        const name = s.local.type === "Identifier" ? s.local.name : s.local.value;
        const alias = s.exported.type === "Identifier" ? s.exported.name : s.exported.value;
        if (d.source?.value === shared) {
          const typeOnly = d.exportKind === "type" || s.exportKind === "type";
          result.push(`reexport ${typeOnly ? "type " : ""}${name} ${alias}`);
        }
        if (!d.source) {
          localNames.push(name);
          result.push(`local ${name} ${alias}`, `export ${alias}`);
        }
      }
      if (localNames.length > 1) {
        result.push(`combined ${localNames.sort().join(" ")}`);
      }
    }
    if (d.type === "ExportAllDeclaration" && !d.exported) {
      result.push(`all from ${d.source.value}`);
    }
    if (
      d.type === "ExportAllDeclaration" &&
      d.exported?.type === "Identifier" &&
      d.source.value === shared
    ) {
      result.push(`reexport * ${d.exported.name}`);
    }
    if (d.type === "ExportDefaultDeclaration") {
      const def = d.declaration;
      if (def.type === "Identifier") {
        result.push(`default ${def.name}`);
      }
      if (def.type === "FunctionDeclaration" && def.id) {
        result.push(`default ${def.id.name}`);
      }
    }
  }
  return result;
}
