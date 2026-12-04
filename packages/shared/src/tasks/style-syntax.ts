import { parse, type ParserOptions } from "@babel/parser";
import { type Node, VISITOR_KEYS } from "@babel/types";

function memberName(node: Node): string | undefined {
  if (node.type === "Identifier") return node.name;
  if (node.type !== "MemberExpression" && node.type !== "OptionalMemberExpression") return;
  const object = memberName(node.object);
  const property = node.computed
    ? node.property.type === "StringLiteral" && node.property.value
    : node.property.type === "Identifier" && node.property.name;
  if (object && property) return `${object}.${property}`;
}

function parseStyleSource(source: string, file: string) {
  const plugins: NonNullable<ParserOptions["plugins"]> = [];
  if (/\.[cm]?tsx?$/.test(file)) plugins.push("typescript");
  if (/\.[jt]sx$/.test(file)) plugins.push("jsx");
  return parse(source, { sourceType: "unambiguous", plugins });
}

export function withoutStyleLintDirectives(source: string, file: string) {
  const comments = parseStyleSource(source, file).comments ?? [];
  let end = 0;
  const parts: string[] = [];
  for (const comment of comments) {
    if (
      !/^\s*(?:eslint|oxlint)-(?:disable|enable)\b/.test(comment.value) ||
      comment.start == null ||
      comment.end == null
    )
      continue;
    parts.push(source.slice(end, comment.start));
    parts.push(source.slice(comment.start, comment.end).replace(/[^\r\n]/g, " "));
    end = comment.end;
  }
  parts.push(source.slice(end));
  return parts.join("");
}

function literalReturn(node: Node | null | undefined) {
  const statement = node?.type === "BlockStatement" && node.body.length === 1 ? node.body[0] : node;
  return statement?.type === "ReturnStatement" && statement.argument?.type === "BooleanLiteral"
    ? statement.argument.value
    : undefined;
}

export function styleSyntax(source: string, file: string) {
  const root = parseStyleSource(source, file);
  const locations = new Map<string, { file: string; line: number; column: number }[]>();
  function visit(node: Node) {
    const names: (string | undefined)[] = [];
    switch (node.type) {
      case "Identifier":
        names.push(node.name);
        break;
      case "VariableDeclaration":
        names.push(node.kind);
        break;
      case "ForStatement":
      case "ForInStatement":
      case "ForOfStatement":
        names.push("for");
        break;
      case "IfStatement": {
        names.push("if");
        const left = literalReturn(node.consequent);
        const right = literalReturn(node.alternate);
        if (left !== undefined && right !== undefined && left !== right)
          names.push("if-boolean-return");
        break;
      }
      case "TSAnyKeyword":
        names.push("any");
        break;
      case "CallExpression":
      case "OptionalCallExpression":
        names.push(memberName(node.callee));
        break;
    }
    for (const name of names) {
      if (!name || !node.loc) continue;
      const found = locations.get(name) ?? [];
      found.push({ file, line: node.loc.start.line, column: node.loc.start.column + 1 });
      locations.set(name, found);
    }
    for (const key of VISITOR_KEYS[node.type] ?? []) {
      const value = (node as unknown as Record<string, unknown>)[key];
      if (Array.isArray(value)) {
        for (const child of value) if (child) visit(child);
      } else if (value) visit(value as Node);
    }
  }
  visit(root);
  return locations;
}
