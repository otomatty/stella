// このファイルは書き換えないでください
import source from "../src/q05-20-require-text.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { requireText, portBatch } from "../src/q05-20-require-text";
test("問20 requireText", () => {
  expect(requireText("  a ")).toBe("a");
  expect(() => requireText("   ")).toThrow("空です");
  expectTypeOf(requireText).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(requireText).returns.toEqualTypeOf<string>();
});

test("portBatch の確認", () => {
  expect(portBatch([" ", `{"port":80}`, "{"], [])).toStrictEqual({
    ports: [80],
    errors: ["1行目: 空です", "3行目: JSON不正"],
  });
  expect(portBatch(["null", `{"port":"80"}`], [])).toStrictEqual({
    ports: [],
    errors: ["1行目: portなし", "2行目: portなし"],
  });
  expect(portBatch([], [])).toStrictEqual({ ports: [], errors: [] });
  const attempts: string[] = [];
  expect(
    portBatch(['{"port": 3.5}', "broken", "{}", "  ", '{"port": 443}'], attempts),
  ).toStrictEqual({
    ports: [443],
    errors: ["1行目: 範囲外", "2行目: JSON不正", "3行目: portなし", "4行目: 空です"],
  });
  expect(attempts).toEqual(["1", "2", "3", "4", "5"]);
  expectTypeOf(portBatch).toEqualTypeOf<
    (lines: readonly string[], log: string[]) => { ports: number[]; errors: string[] }
  >();
  const log = ["前"];
  expect(
    portBatch([`{"port":0}`, `{"port":1}`, `{"port":65536}`, `{"port":65535}`], log),
  ).toStrictEqual({ ports: [1, 65535], errors: ["1行目: 範囲外", "3行目: 範囲外"] });
  expect(log).toStrictEqual(["前", "1", "2", "3", "4"]);
});

test("例外を捕まえる処理と最後まで行う記録", () => {
  const body = declaration(source, "portBatch").body;
  expect(
    nodes(body, "TryStatement").some(
      (node) =>
        node.handler !== null &&
        node.finalizer !== null &&
        nodes(node.finalizer, "CallExpression").length > 0 &&
        nodes(node.handler, "SwitchStatement").some((choice) => {
          const cases = nodes(choice.cases, "SwitchCase");
          const names = cases.flatMap((c) => nodes(c.test, "Literal").map((test) => test.value));
          return (
            cases.some((c) => c.test === null) &&
            names.includes("SyntaxError") &&
            names.includes("RangeError")
          );
        }),
    ),
  ).toBe(true);
});
