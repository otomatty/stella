/**
 * 教材の検査専用。解答の実行や型の正しさの検査は、別途受講者と同じランナーで行う。
 * 文字数やコメント数を難度に使わず、雛形から何を実装したか、何を確かめたかを返す。
 */
import { parse } from "@babel/parser";
import { type Node, VISITOR_KEYS } from "@babel/types";

function program(text: string) {
  return parse(text, { sourceType: "module", plugins: ["typescript"], attachComment: false })
    .program;
}

function children(node: Node): Node[] {
  const result: Node[] = [];
  for (const key of VISITOR_KEYS[node.type] ?? []) {
    const child: unknown = Reflect.get(node, key);
    for (const value of Array.isArray(child) ? child : [child]) {
      if (value && typeof value === "object" && "type" in value) result.push(value as Node);
    }
  }
  return result;
}

function each(node: Node, visit: (node: Node) => void) {
  visit(node);
  for (const child of children(node)) each(child, visit);
}

function member(node: Node): string | undefined {
  if (node.type === "Identifier") return node.name;
  if (node.type === "MemberExpression" || node.type === "OptionalMemberExpression") {
    const target = member(node.object);
    if (target && !node.computed && node.property.type === "Identifier")
      return `${target}.${node.property.name}`;
  }
  return;
}

// 変数名、関数名、値だけを変えた写しを見つける。演算子、呼び出したメソッド、型の構造は区別。
function operation(node: Node): string {
  switch (node.type) {
    case "BinaryExpression":
    case "LogicalExpression":
    case "AssignmentExpression":
    case "UpdateExpression":
    case "UnaryExpression":
      return node.operator;
    case "OptionalCallExpression":
    case "CallExpression":
      if (
        (node.callee.type === "MemberExpression" ||
          node.callee.type === "OptionalMemberExpression") &&
        !node.callee.computed &&
        node.callee.property.type === "Identifier"
      )
        return node.callee.property.name;
      return "";
    case "TSTypeReference":
      return node.typeName.type === "Identifier" &&
        /^(?:Promise|Pick|Omit|Record|Required|Readonly|Partial|Exclude|Extract|ReturnType|Awaited|Parameters|NonNullable|Map|Set)$/.test(
          node.typeName.name,
        )
        ? node.typeName.name
        : "";
    case "NewExpression":
      return member(node.callee) ?? "";
    case "TSTypeOperator":
      return node.operator;
    default:
      return "";
  }
}

function shape(node: Node): string {
  return `${node.type}:${operation(node)}(${children(node).map(shape).join(",")})`;
}

function topLevel(node: Node) {
  if (node.type === "ExportNamedDeclaration" || node.type === "ExportDefaultDeclaration")
    return node.declaration;
  return node;
}

function parts(root: ReturnType<typeof program>) {
  return root.body.flatMap((item) => {
    // 公開口を作る課題では、複数ファイルの定義を名前・型を区別してまとめること自体が解答。
    if (item.type === "ExportNamedDeclaration" && item.source) return [shape(item)];
    const node = topLevel(item);
    if (!node || node.type === "ImportDeclaration") return [];
    // 関数名・注釈を変えただけの処理も同じものとみなす。
    return [shape(node.type === "FunctionDeclaration" ? node.body : node)];
  });
}

function skill(node: Node): string | undefined {
  switch (node.type) {
    case "IfStatement":
    case "ConditionalExpression":
      return "branch";
    case "SwitchStatement":
      return "switch";
    case "ForOfStatement":
    case "ForInStatement":
    case "ForStatement":
    case "DoWhileStatement":
    case "WhileStatement":
      return "loop";
    case "BinaryExpression":
    case "LogicalExpression":
    case "AssignmentExpression":
    case "UnaryExpression":
    case "UpdateExpression":
      return `operator:${node.operator}`;
    case "CallExpression":
    case "OptionalCallExpression":
      return `call:${operation(node) || "function"}`;
    case "NewExpression":
      return `new:${operation(node)}`;
    case "MemberExpression":
    case "OptionalMemberExpression":
      return node.computed ? "index" : "property";
    case "TemplateLiteral":
      return node.expressions.length ? "template" : undefined;
    case "TSTypeReference":
      return operation(node) ? `type:${operation(node)}` : undefined;
    case "VariableDeclaration":
      return node.kind === "let" ? "let" : undefined;
    case "ThrowStatement":
    case "TryStatement":
    case "AwaitExpression":
    case "ArrowFunctionExpression":
    case "ObjectExpression":
    case "ArrayExpression":
    case "ObjectPattern":
    case "ArrayPattern":
    case "SpreadElement":
    case "RestElement":
    case "AssignmentPattern":
    case "ClassDeclaration":
    case "ClassMethod":
    case "TSParameterProperty":
    case "TSInterfaceDeclaration":
    case "TSUnionType":
    case "TSIntersectionType":
    case "TSIndexSignature":
    case "TSTypeOperator":
    case "TSTypePredicate":
    case "TSIndexedAccessType":
    case "TSConditionalType":
    case "TSMappedType":
    case "TSTupleType":
    case "TSPropertySignature":
    case "TSFunctionType":
    case "TSInferType":
    case "TSTypeParameter":
      return node.type;
    default:
      return;
  }
}
function skills(root: Node) {
  const counts = new Map<string, number>();
  each(root, (node) => {
    const name = skill(node);
    if (name) counts.set(name, (counts.get(name) ?? 0) + 1);
  });
  return counts;
}

// 復習先との照合に使う。型注釈を増やすだけで実装量は増えないよう、操作数とは分ける。
function topicsOf(root: Node, skills: Map<string, number>) {
  const topics = new Map(skills);
  const count = (name: string) => topics.set(name, (topics.get(name) ?? 0) + 1);
  each(root, (node) => {
    if (node.type === "VariableDeclaration" && node.kind === "const") count("const");
    if (node.type === "TSTypeQuery") count("type:typeof");
    if (node.type === "TSTypeOperator") count("type:" + node.operator);
    if (node.type === "TSPropertySignature" && node.readonly) count("readonly");
    if (node.type === "Identifier" && node.optional) count("optional");
    if (node.type === "TSUnknownKeyword") count("unknown");
    if (node.type === "TSNeverKeyword") count("never");
    if (node.type === "TSTypeParameter" && node.constraint) count("constraint");
    if (node.type === "ClassDeclaration" && node.superClass) count("extends");
    if (node.type === "BreakStatement" || node.type === "ContinueStatement") count(node.type);
    if (node.type === "CallExpression") {
      const fn = member(node.callee);
      if (fn === "assertNever") count("call:assertNever");
      if (fn === "fetch" || fn === "globalThis.fetch") count("fetch");
    }
  });
  return topics;
}

function namesIn(node: Node) {
  const names = new Set<string>();
  each(node, (item) => {
    if (item.type === "Identifier") names.add(item.name);
  });
  return names;
}

// 比較する入力から位置やコメントを除く。"" と " " は別の入力で、1 と 1.0 は同じ。
function inputKey(node: Node) {
  return JSON.stringify(node, (key, value: unknown) =>
    key === "loc" || key === "start" || key === "end" || key === "extra"
      ? undefined
      : typeof value === "bigint"
        ? String(value)
        : value,
  );
}

function assertions(
  tests: ReturnType<typeof program>,
  code: string,
  id: string,
  writes: ReadonlySet<string>,
) {
  const direct = new Map<string, string>();
  const raw = new Set<string>();
  const syntax = new Set<string>();
  const source = (node: Node) => code.slice(node.start ?? 0, node.end ?? 0).replace(/\s+/g, "");
  for (const item of tests.body) {
    if (item.type !== "ImportDeclaration") continue;
    const path = item.source.value.replace(/\.(?:js|ts)$/, "");
    for (const symbol of item.specifiers) {
      if (path === `../src/${id}`) {
        const name =
          symbol.type === "ImportSpecifier" && symbol.imported.type === "Identifier"
            ? symbol.imported.name
            : symbol.local.name;
        direct.set(symbol.local.name, name);
      }
      if (path === `../src/${id}.ts?raw`) raw.add(symbol.local.name);
      if (path === "./syntax") syntax.add(symbol.local.name);
    }
  }

  const typed = new Set<string>();
  const values = new Set<string>();
  const inputs = new Set<string>();
  const checks = new Set<string>();
  const concreteTypes = new Map<string, Set<string>>();
  const signatures = new Set<string>();
  const callbacks = new Map<string, Set<string>>();
  const tested = new Set<string>();
  const disabled = new Set<string>();
  const controlled = new Set<string>();
  const awaitedTools = new Set<string>();
  const calls = new Set<string>();
  const imports = new Set<string>();
  const invoked = new Set<string>();
  const testBodies: Node[] = [];
  let checkedOrder = false;
  let mocksFetch = false;
  let released = false;
  let failed = false;
  const observed = new Set<string>();
  // テストごとに、変数に受け取った結果を元の関数までたどる。別のテストで同名の変数を
  // 使っていても、呼び出しただけの関数を採点済みにはしない。
  const origins = (node: Node, aliases: Map<string, Set<string>>) => {
    const names = new Set<string>();
    for (const id of namesIn(node)) {
      const imported = direct.get(id);
      if (imported) names.add(imported);
      for (const name of aliases.get(id) ?? []) names.add(name);
    }
    return names;
  };
  const bind = (node: Node, aliases: Map<string, Set<string>>) => {
    if (node.type === "VariableDeclarator" && node.init) {
      const used = origins(node.init, aliases);
      for (const name of namesIn(node.id)) aliases.set(name, used);
    }
    if (node.type === "FunctionDeclaration" && node.id)
      aliases.set(node.id.name, origins(node.body, aliases));
    if (node.type === "ClassDeclaration" && node.id && node.superClass)
      aliases.set(node.id.name, origins(node.superClass, aliases));
  };
  const top = new Map<string, Set<string>>();
  const depends = (node: Node, names: Set<string>) =>
    [...namesIn(node)].some((name) => names.has(name));
  const remember = (map: Map<string, Set<string>>, name: string, key: string) => {
    const keys = map.get(name) ?? new Set<string>();
    keys.add(key);
    map.set(name, keys);
  };

  // import 文そのものを採点の証拠にしない。別名で読み込んだ場合も公開名で記録する。
  const blocks = tests.body.filter((item) => item.type !== "ImportDeclaration");
  for (const block of blocks) {
    if (block.type === "VariableDeclaration")
      for (const decl of block.declarations) bind(decl, top);
    else bind(block, top);
    each(block, (node) => {
      if (node.type === "VariableDeclarator" && node.init) {
        if (
          node.init.type === "CallExpression" &&
          member(node.init.callee) === "controlled" &&
          node.id.type === "Identifier"
        )
          controlled.add(node.id.name);
      }
      if (node.type === "Identifier" && direct.has(node.name)) imports.add(node.name);

      if (node.type !== "CallExpression" && node.type !== "NewExpression") return;
      const target = member(node.callee);
      if (
        target === "vi.stubGlobal" &&
        node.arguments[0]?.type === "StringLiteral" &&
        node.arguments[0].value === "fetch" &&
        node.arguments.length > 1
      )
        mocksFetch = true;
      if (
        target &&
        /^(?:test|it|describe)\.(?:\w+\.)*(only|skip|todo|skipIf|runIf)(?:\.|$)/.test(target)
      )
        disabled.add(target);
      if (target && /^(?:test|it)(?:\.concurrent)?$/.test(target)) {
        const callback = node.arguments.find(
          (arg) => arg.type === "ArrowFunctionExpression" || arg.type === "FunctionExpression",
        );
        if (callback) testBodies.push(callback.body);
      }
    });
  }

  // 外に置いただけの関数や評価されない例は、実行されるテストとして数えない。
  for (const body of testBodies)
    each(body, (node) => {
      if (
        node.type === "StringLiteral" &&
        [
          "SwitchStatement",
          "SwitchCase",
          "CallExpression",
          "assertNever",
          "TSInterfaceDeclaration",
          "VariableDeclarator",
        ].includes(node.value)
      )
        checks.add(node.value);
      if (node.type !== "CallExpression" && node.type !== "NewExpression") return;
      const target = member(node.callee);
      if (target && direct.has(target)) {
        invoked.add(direct.get(target) ?? target);
        for (const arg of node.arguments) {
          if (depends(arg, controlled)) awaitedTools.add(direct.get(target) ?? target);
        }
      }
      // fetch は引数に渡さず、vi で置き換えた関数の応答をテストから制御する。
      if (
        target?.endsWith(".mockImplementation") &&
        node.arguments.some((arg) => depends(arg, controlled))
      )
        awaitedTools.add(target);
      if (target && syntax.has(target) && node.arguments.some((arg) => depends(arg, raw)))
        calls.add(target);
      if (
        node.callee.type === "MemberExpression" &&
        node.callee.property.type === "Identifier" &&
        depends(node.callee.object, controlled)
      ) {
        if (node.callee.property.name === "finish") released = true;
        if (node.callee.property.name === "fail") failed = true;
      }
    });
  for (const body of testBodies) {
    // void の課題は、呼び出した後の引数やコールバックの記録を確かめる。
    // 別テストの同じ変数名や、呼び出す前の状態は採点の根拠にしない。
    const aliases = new Map(top);
    const effects = new Map<string, { name: string; key: string }>();
    const results = new Map<string, string>();
    const checkedInput = (value: Node): string => {
      // 同じ呼び出しの戻り値を、複数のプロパティに分けて比べても入力は1通り。
      let base = value;
      while (base.type === "MemberExpression" || base.type === "OptionalMemberExpression")
        base = base.object;
      if (base.type === "Identifier") return results.get(base.name) ?? inputKey(value);
      if (
        base.type === "CallExpression" &&
        base.callee.type === "Identifier" &&
        direct.has(base.callee.name)
      )
        return inputKey(base);
      return inputKey(value);
    };
    each(body, (node) => {
      bind(node, aliases);
      if (node.type === "VariableDeclarator" && node.init && node.id.type === "Identifier") {
        const init = node.init.type === "AwaitExpression" ? node.init.argument : node.init;
        if (
          init.type === "CallExpression" &&
          init.callee.type === "Identifier" &&
          direct.has(init.callee.name)
        )
          results.set(node.id.name, inputKey(init));
      }
      if (
        node.type === "CallExpression" &&
        node.callee.type === "MemberExpression" &&
        node.callee.property.type === "Identifier" &&
        node.callee.property.name === "then"
      ) {
        // モック時計を進めてから、解決時に記録した値やフラグを調べるテスト。
        const used = origins(node.callee.object, aliases);
        for (const callback of node.arguments) {
          if (callback.type === "ArrowFunctionExpression" || callback.type === "FunctionExpression")
            each(callback.body, (child) => {
              if (child.type === "AssignmentExpression" && child.left.type === "Identifier")
                aliases.set(child.left.name, used);
            });
        }
      }
      if (node.type === "CallExpression" && node.callee.type === "Identifier") {
        const name = direct.get(node.callee.name);
        if (name && writes.has(name)) {
          const effect = { name, key: inputKey(node) };
          for (const arg of node.arguments) {
            if (arg.type === "Identifier") effects.set(arg.name, effect);
            if (arg.type === "ArrowFunctionExpression" || arg.type === "FunctionExpression") {
              each(arg.body, (child) => {
                if (child.type === "MemberExpression" && child.object.type === "Identifier")
                  effects.set(child.object.name, effect);
              });
            }
          }
        }
      }
      if (node.type !== "CallExpression" || node.callee.type !== "MemberExpression") return;
      let cursor: Node = node.callee.object;
      while (cursor.type === "MemberExpression") cursor = cursor.object;
      if (cursor.type !== "CallExpression" || cursor.callee.type !== "Identifier") return;
      const kind = cursor.callee.name;
      if (kind !== "expect" && kind !== "expectTypeOf") return;
      const first = cursor.arguments[0];
      const matcher = node.callee.property.type === "Identifier" ? node.callee.property.name : "";
      if (!matcher.startsWith("to")) return;
      if (
        kind === "expect" &&
        first &&
        depends(first, controlled) &&
        namesIn(first).has("calls") &&
        ["toEqual", "toStrictEqual"].includes(matcher)
      )
        checkedOrder = true;
      const mutation =
        kind === "expect" && first
          ? [...namesIn(first)].map((name) => effects.get(name)).find(Boolean)
          : undefined;
      const used = origins(kind === "expect" && first ? first : cursor, aliases);
      if (mutation) used.add(mutation.name);
      if (!used.size) return;
      if (
        kind === "expect" &&
        first &&
        node.arguments[0] &&
        inputKey(first) === inputKey(node.arguments[0])
      )
        return;
      for (const name of used) tested.add(name);
      if (kind === "expectTypeOf") {
        typed.add(source(node));
        if (
          first?.type === "Identifier" &&
          direct.has(first.name) &&
          matcher === "toEqualTypeOf" &&
          node.typeArguments?.params.some(
            (type) => type.type === "TSFunctionType" && type.typeParameters,
          )
        ) {
          signatures.add(direct.get(first.name) ?? first.name);
        }
        if (
          first?.type === "TSInstantiationExpression" &&
          first.expression.type === "Identifier" &&
          first.typeArguments &&
          matcher === "toEqualTypeOf" &&
          namesIn(node.callee).has("returns")
        ) {
          const symbol = direct.get(first.expression.name);
          if (symbol) remember(concreteTypes, symbol, inputKey(first.typeArguments));
        }
        return;
      }
      // 同じ入力に対する比較の数やメッセージの違いを、別のケースとして水増ししない。
      if (!first) return;
      for (const name of used) observed.add(name);
      values.add(source(node));
      inputs.add(mutation?.key ?? checkedInput(first));
      each(first, (part) => {
        if (part.type !== "CallExpression" || part.callee.type !== "Identifier") return;
        const name = direct.get(part.callee.name);
        if (!name) return;
        for (const arg of part.arguments) {
          if (arg.type === "ArrowFunctionExpression" || arg.type === "FunctionExpression")
            remember(callbacks, name, shape(arg.body));
        }
      });
    });
  }
  return {
    imports,
    tested,
    observed,
    invoked,
    typed,
    values,
    inputs,
    concreteTypes,
    signatures,
    callbacks,
    checks,
    disabled,
    registered: testBodies.length > 0,
    mocksFetch,
    checksTiming: checkedOrder && released && awaitedTools.size > 0,
    checksRejection: failed,
    readsSource: raw.size > 0 && calls.size > 0,
  };
}

export function exerciseEvidence(id: string, starter: string, solution: string, test: string) {
  const start = program(starter);
  const answer = program(solution);
  const tests = program(test);
  const given = skills(start);
  const implemented = skills(answer);
  const additions = new Set<string>();
  let operations = 0;
  for (const [name, total] of implemented) {
    const added = total - (given.get(name) ?? 0);
    if (added > 0) {
      additions.add(name);
      // 同じ比較の繰り返しだけで難度を引き上げない。
      operations += Math.min(2, added);
    }
  }
  const provided = new Set(parts(start));
  const work = parts(answer).filter((key) => !provided.has(key));
  const unsafePredicates = new Set<string>();
  const genericFunctions: string[] = [];
  const functions: string[] = [];
  const writes = new Set<string>();
  let valueExport = false;
  let runtimeChanges = false;
  const complete = topicsOf(answer, implemented);
  const providedTopics = topicsOf(start, given);
  const practiced = new Set(
    [...complete].filter(([name, n]) => n > (providedTopics.get(name) ?? 0)).map(([name]) => name),
  );
  for (const statement of answer.body) {
    if (statement.type === "ExportAllDeclaration" && statement.exportKind !== "type")
      valueExport = true;
    if (
      statement.type === "ExportNamedDeclaration" &&
      statement.exportKind !== "type" &&
      statement.specifiers.some((s) => s.type !== "ExportSpecifier" || s.exportKind !== "type")
    )
      valueExport = true;
    const decl = topLevel(statement);
    if (!decl) continue;
    if (
      statement.type === "ExportNamedDeclaration" &&
      ["FunctionDeclaration", "ClassDeclaration", "VariableDeclaration"].includes(decl.type)
    )
      valueExport = true;
    if (
      statement.type === "ExportNamedDeclaration" &&
      decl.type === "FunctionDeclaration" &&
      decl.id &&
      !provided.has(shape(decl.body))
    ) {
      functions.push(decl.id.name);
      if (decl.typeParameters) genericFunctions.push(decl.id.name);
    }
    if (
      statement.type === "ExportNamedDeclaration" &&
      decl.type === "VariableDeclaration" &&
      !provided.has(shape(decl))
    ) {
      for (const binding of decl.declarations) {
        const init = binding.init;
        if (
          binding.id.type !== "Identifier" ||
          (init?.type !== "ArrowFunctionExpression" && init?.type !== "FunctionExpression")
        )
          continue;
        functions.push(binding.id.name);
        if (init.typeParameters) genericFunctions.push(binding.id.name);
        if (
          init.returnType?.type === "TSTypeAnnotation" &&
          init.returnType.typeAnnotation.type === "TSVoidKeyword"
        )
          writes.add(binding.id.name);
      }
    }
    if (decl.type === "FunctionDeclaration" && decl.returnType?.type === "TSTypeAnnotation") {
      const result = decl.returnType.typeAnnotation;
      if (result.type === "TSVoidKeyword" && decl.id) writes.add(decl.id.name);
      if (
        result.type === "TSTypePredicate" &&
        !result.asserts &&
        result.typeAnnotation?.typeAnnotation.type === "TSNumberKeyword"
      ) {
        each(decl.body, (node) => {
          if (
            node.type === "CallExpression" &&
            [
              "Number.isNaN",
              "Number.isFinite",
              "Number.isInteger",
              "Number.isSafeInteger",
              "isNaN",
              "isFinite",
            ].includes(member(node.callee) ?? "")
          )
            unsafePredicates.add(decl.id?.name ?? "");
        });
      }
    }
  }
  for (const part of work)
    if (!part.startsWith("TS") && part !== "BlockStatement:()") runtimeChanges = true;
  return {
    additions,
    operations,
    work,
    genericFunctions,
    functions,
    valueExport,
    runtimeChanges,
    callsNever: complete.has("call:assertNever"),
    unsafePredicates: [...unsafePredicates],
    features: new Set(implemented.keys()),
    topics: new Set(complete.keys()),
    practiced,
    ...assertions(tests, test, id, writes),
  };
}
