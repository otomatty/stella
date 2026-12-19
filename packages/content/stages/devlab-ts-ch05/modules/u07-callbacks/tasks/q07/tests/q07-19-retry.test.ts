// このファイルは書き換えないでください
import source from "../src/q07-19-retry.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { retry, retryLog } from "../src/q07-19-retry";
test("問19 retry", () => {
  const attempts: number[] = [];
  expect(
    retry(3, (attempt) => {
      attempts.push(attempt);
      return attempt === 2;
    }),
  ).toBe(true);
  expect(attempts).toEqual([1, 2]);
  expect(retry(3, () => false)).toBe(false);
  expectTypeOf(retry).parameters.toEqualTypeOf<[number, (attempt: number) => boolean]>();
  expectTypeOf(retry).returns.toEqualTypeOf<boolean>();
});

test("retryLog の確認", () => {
  expect(retryLog([], () => false, 0)).toBe(false);
  expect(retryLog([], (i) => i === 3)).toBe(true);

  const log: number[] = [];
  expect(
    retryLog(
      log,
      (i) => {
        expect(log.at(-1)).toBe(i);
        return i === 2;
      },
      5,
    ),
  ).toBe(true);
  expect(log).toStrictEqual([1, 2]);
  const failures: number[] = [];
  expect(retryLog(failures, () => false)).toBe(false);
  expect(failures).toStrictEqual([1, 2, 3]);
});

test("既定の回数を省略できる", () => {
  expectTypeOf(retryLog).toEqualTypeOf<
    (log: number[], fn: (attempt: number) => boolean, times?: number) => boolean
  >();
});

test("繰り返しの中でコールバックを呼ぶ", () => {
  const fn = declaration(source, "retry");
  const params = fn.params.flatMap((p) => (p.type === "Identifier" ? [p.name] : []));
  const loops = [...nodes(fn.body, "ForStatement"), ...nodes(fn.body, "ForOfStatement")];
  expect(
    loops.some((loop) =>
      nodes(loop.body, "CallExpression").some((call) =>
        nodes(call.callee, "Identifier").some(
          (id) => id === call.callee && params.some((name) => name === id.name),
        ),
      ),
    ),
  ).toBe(true);
  const methods = nodes(fn.body, "MemberExpression")
    .flatMap((m) => nodes(m.property, "Identifier"))
    .map((i) => String(i.name));
  expect(
    methods.filter((key) =>
      ["map", "filter", "find", "some", "every", "reduce", "forEach"].includes(key),
    ),
  ).toEqual([]);
});
