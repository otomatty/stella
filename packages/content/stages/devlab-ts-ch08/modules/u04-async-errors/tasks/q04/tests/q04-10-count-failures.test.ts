// このファイルは書き換えないでください
import source from "../src/q04-10-count-failures.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { countFailures } from "../src/q04-10-count-failures";
// 呼ばれた回数を数え、最初の failTimes 回は "失敗 1" のような Error で失敗する task を作る
const flaky = (failTimes: number, value: number) => {
  const counter = { calls: 0 };
  const task = async () => {
    counter.calls += 1;
    await Promise.resolve();
    if (counter.calls <= failTimes) {
      throw new Error(`失敗 ${counter.calls}`);
    }
    return value;
  };
  return { counter, task };
};

// いつも失敗する task
const failing = (message: string) => async (): Promise<number> => {
  await Promise.resolve();
  throw new Error(message);
};
afterEach(() => {
  vi.useRealTimers();
});

test("問10 countFailures", async () => {
  await expect(countFailures([flaky(0, 1).task, failing("x"), failing("y")])).resolves.toBe(2);
  await expect(countFailures([])).resolves.toBe(0);
  expectTypeOf(countFailures).returns.toEqualTypeOf<Promise<number>>();
});

test("境界と組み合わせ", async () => {
  await expect(
    countFailures([
      () => {
        throw new Error("即時");
      },
      () => Promise.resolve(0),
      failing("a"),
    ]),
  ).resolves.toBe(2);
  await expect(countFailures([flaky(0, 0).task, flaky(0, 1).task])).resolves.toBe(0);
  await expect(countFailures([failing("a"), failing("b"), failing("c")])).resolves.toBe(3);
});

test("非同期の実行と例外処理", () => {
  expect(declaration(source, "countFailures").async).toBe(true);
  expect(
    nodes(declaration(source, "countFailures").body, "CallExpression").some((c) =>
      nodes(c.callee, "Identifier").some((i) => i.name === "allSettled"),
    ),
  ).toBe(true);
});
