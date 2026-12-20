import { parse } from "@babel/parser";
import type { Node } from "@babel/types";

/** 検査のためにテストを import しない。呼び出しのリテラルだけを読む。 */
function property(node: Node | null | undefined, key: string) {
  if (node?.type === "ObjectExpression") {
    for (const item of node.properties) {
      if (item.type !== "ObjectProperty" || item.computed) continue;
      const name =
        item.key.type === "Identifier"
          ? item.key.name
          : item.key.type === "StringLiteral"
            ? item.key.value
            : undefined;
      if (name === key) return item.value;
    }
  }
  return undefined;
}

function array(node?: Node | null) {
  return node?.type === "ArrayExpression" ? node.elements : [];
}

function string(node?: Node | null) {
  return node?.type === "StringLiteral" ? node.value : "";
}

function hasRows(node?: Node | null) {
  return (
    property(node, "rows")?.type === "ArrayExpression" && array(property(node, "names")).length > 0
  );
}

// 1単元の中では表を共用する。各問題が実際に読む表の組み合わせで入力の重複を調べる。
function repeatedInput(keys: string[], inputs: string[][]): string | undefined {
  const seen = new Map<string, string>();
  for (const [index, input] of inputs.entries()) {
    if (!input.length) continue;
    const signature = JSON.stringify(input);
    const previous = seen.get(signature);
    if (previous) return `${previous} と ${keys[index]} の入力が同じです`;
    seen.set(signature, keys[index]);
  }
}

/** 超入門の表はリテラルの配列。書いた位置や引用符が違っても値で比べる。 */
function inlineRows(node?: Node | null) {
  return JSON.stringify(node, (key, value) =>
    [
      "start",
      "end",
      "loc",
      "extra",
      "leadingComments",
      "trailingComments",
      "innerComments",
    ].includes(key)
      ? undefined
      : value,
  );
}

/** checkSelect は例・別データ・空表を内部で実行する。checkSql は指定されたケースを実行する。 */
export function sqlTestIssues(
  source: string,
  id: string,
  data: Record<string, Record<string, string>>,
  createsTable = false,
) {
  const { body } = parse(source, { sourceType: "module", plugins: ["typescript"] }).program;
  const calls = body.flatMap((node) => {
    if (node.type !== "ExpressionStatement" || node.expression.type !== "CallExpression") return [];
    const { callee, arguments: args } = node.expression;
    if (callee.type !== "Identifier" || !["checkSelect", "checkSql"].includes(callee.name))
      return [];
    return [{ name: callee.name, args }];
  });
  if (calls.length !== 1 || string(calls[0].args[0]) !== id)
    return [`${id} を採点する呼び出しが必要です`];
  const {
    name,
    args: [, spec, output],
  } = calls[0];
  if (name === "checkSelect") {
    const inputs = spec?.type === "ObjectExpression" ? spec.properties : [];
    if (
      !inputs.length ||
      inputs.some(
        (table) =>
          table.type !== "ObjectProperty" ||
          !array(property(table.value, "example")).length ||
          !array(property(table.value, "other")).length,
      ) ||
      !array(property(output, "example")).length ||
      !array(property(output, "other")).length
    )
      return ["入力と出力に例の表と別データが必要です"];
    const keys = ["example", "other"];
    const duplicate = repeatedInput(
      keys,
      keys.map((key) =>
        inputs.flatMap((table) =>
          table.type === "ObjectProperty" ? [inlineRows(property(table.value, key))] : [],
        ),
      ),
    );
    return duplicate ? [duplicate] : [];
  }
  const tables = array(property(spec, "tables")).map(string);
  const cases = array(property(spec, "cases"));
  const keys = cases.map((scenario) => string(property(scenario, "key")));
  // 新規作成では参照先の表があっても、空の状態は作成直後の表そのものを調べる。
  const required = createsTable ? ["example", "other"] : ["example", "other", "empty"];
  const issues: string[] = [];
  if (
    required.some((key) => !keys.includes(key)) ||
    new Set(keys).size !== keys.length ||
    keys.includes("")
  )
    issues.push(`重複しない ${required.join("・")} のケースが必要です`);
  if (tables.some((table) => !table || keys.some((key) => !data[table]?.[key]?.trim()))) {
    issues.push("テストで使う表か入力データがありません");
  } else if (!issues.length) {
    // 空のDBから作る問題は、作成後に何を登録して調べるかが入力になる。
    const inputs = cases.map((scenario, i) =>
      tables.length
        ? tables.map((table) => data[table][keys[i]].trim())
        : array(property(property(scenario, "checks"), "observations")).map((probe) =>
            string(property(probe, "sql")).trim(),
          ),
    );
    const duplicate = repeatedInput(keys, inputs);
    if (duplicate) issues.push(duplicate);
  }
  for (const [index, scenario] of cases.entries()) {
    if (hasRows(property(scenario, "result"))) continue;
    const checks = property(scenario, "checks");
    const outputs = array(property(checks, "outputs"));
    const observations = array(property(checks, "observations"));
    if (
      createsTable &&
      !observations.some((probe) => {
        const expected = property(probe, "result");
        return hasRows(expected) && array(property(expected, "rows")).length === 0;
      })
    )
      issues.push(`${keys[index]} に作成直後の空の表を調べる検査がありません`);
    if (
      !property(spec, "change") ||
      !outputs.length ||
      !observations.some(
        (probe) =>
          string(property(probe, "sql")) &&
          (hasRows(property(probe, "result")) || string(property(probe, "rejects"))),
      )
    )
      issues.push(`${keys[index]} の出力か操作後の検査がありません`);
  }
  return issues;
}
